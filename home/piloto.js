// Quem pilota: corpo esculpido por volumes fundidos (uma malha só), com esqueleto, macacão, luvas e capacete.
// Medidas em metros; de pé, virado para +z.
import * as T from './three.js';
import { painted } from './carro.js';

const { clamp, lerp } = T.MathUtils, V = (x, y, z) => new T.Vector3(x, y, z);
const { sqrt, abs } = Math, len = (a, b, c) => sqrt(a * a + b * b + c * c);
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const ell = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], q = len(a, b, d), g = len(a / r[0], b / r[1], d / r[2]); return g < 1e-6 ? -r[0] : q * (q - 1) / g; };
const cone = (x, y, z, a, b, ra, rb) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1); return len(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h); };

// superfície de um volume (surface nets), com normais tiradas do próprio volume
// é um gerador: quem chama decide se faz de uma vez ou em fatias curtas, para não travar a página
function* skin(f, lo, hi, s, mirror) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / s) + 1), [X, Y, Z] = n, g = new Float32Array(X * Y * Z), id = (i, j, k) => i + X * (j + Y * k), cell = new Int32Array(X * Y * Z).fill(-1), P = [], ix = [];
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) { if (j % 24 === 0) yield; for (let i = 0; i < X; i++) {
    if (mirror && i > (X - 1) / 2) { g[id(i, j, k)] = g[id(X - 1 - i, j, k)]; continue; }
    const c = i - i % 4 + X * (j - j % 4 + Y * (k - k % 4)), far = i % 4 || j % 4 || k % 4 ? abs(g[c]) > 7.5 * s : false;       // longe da superfície não precisa de detalhe
    g[id(i, j, k)] = far ? g[c] : f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s);
  } }
  const C = [0, 1, 2, 3, 4, 5, 6, 7].map(c => [c & 1, c >> 1 & 1, c >> 2]), E = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) E.push([a, a | b]);
  for (let k = 0; k < Z - 1; k++) for (let j = 0, _ = yield; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let m = 0; const v = C.map((c, q) => { const w = g[id(i + c[0], j + c[1], k + c[2])]; if (w < 0) m |= 1 << q; return w; }); if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, t = 0; for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) { const h = v[a] / (v[a] - v[b]); x += lerp(C[a][0], C[b][0], h); y += lerp(C[a][1], C[b][1], h); z += lerp(C[a][2], C[b][2], h); t++; }
    cell[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + x / t) * s, lo[1] + (j + y / t) * s, lo[2] + (k + z / t) * s);
  }
  const quad = (a, b, c, d, flip) => { if (Math.min(a, b, c, d) < 0) return; flip ? ix.push(a, c, b, a, d, c) : ix.push(a, b, c, a, c, d); };
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const o = g[id(i, j, k)] < 0, c = (a, b, d) => cell[id(i - a, j - b, k - d)];
    if (o !== g[id(i + 1, j, k)] < 0) quad(c(0, 1, 1), c(0, 0, 1), c(0, 0, 0), c(0, 1, 0), !o);
    if (o !== g[id(i, j + 1, k)] < 0) quad(c(1, 0, 1), c(1, 0, 0), c(0, 0, 0), c(0, 0, 1), !o);
    if (o !== g[id(i, j, k + 1)] < 0) quad(c(1, 1, 0), c(0, 1, 0), c(0, 0, 0), c(1, 0, 0), !o);
  }
  const N = [], e = s * .6; for (let q = 0; q < P.length; q += 3) { if (q % 900 === 0) yield; const [x, y, z] = P.slice(q, q + 3), a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = len(a, b, c) || 1; N.push(a / l, b / l, c / l); }
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); G.setIndex(ix); return G;
}

// ---- esqueleto na posição de molde (braços abertos a 38 graus)
const DX = .62, DY = -.785, REST = Math.atan2(DX, -DY), L1 = .43, L2 = .41;
const SH = [.182, 1.425, -.01], EL = [SH[0] + DX * .285, SH[1] + DY * .285, -.012], WR = [EL[0] + DX * .255, EL[1] + DY * .255, .004], HP = [.092, .935, 0], KN = [.102, .505, .012], AN = [.108, .095, -.018];

// corpo; x sempre positivo, porque os dois lados são iguais
function body(x, y, z) {
  x = Math.abs(x);
  let d = ell(x, y, z, [0, 1.3, .004], [.182, .185, .118]);                         // peito
  d = smin(d, ell(x, y, z, [.07, 1.335, .052], [.095, .08, .068]), .06);           // peitoral
  d = smin(d, ell(x, y, z, [.085, 1.36, -.055], [.105, .12, .062]), .07);          // costas
  d = smin(d, ell(x, y, z, [0, 1.08, .004], [.156, .17, .106]), .1);                 // cintura
  d = smin(d, ell(x, y, z, [0, .955, -.006], [.165, .115, .115]), .09);            // quadril
  d = smin(d, ell(x, y, z, [.075, .93, -.062], [.085, .09, .07]), .05);
  d = smin(d, cone(x, y, z, [0, 1.46, -.012], [0, 1.545, .004], .072, .064), .05); // gola
  d = smin(d, cone(x, y, z, [.035, 1.482, -.02], [.17, 1.428, -.012], .05, .054), .07);
  let a = smin(ell(x, y, z, [SH[0] + .006, SH[1] - .016, SH[2]], [.07, .076, .074]), cone(x, y, z, SH, EL, .064, .051), .04);
  a = smin(a, cone(x, y, z, EL, WR, .052, .036), .03); d = smin(d, a, .045);
  let l = cone(x, y, z, HP, KN, .099, .064); l = smin(l, ell(x, y, z, [.112, .76, .018], [.08, .17, .085]), .05); l = smin(l, cone(x, y, z, KN, [.108, .16, -.012], .063, .046), .04); l = smin(l, ell(x, y, z, [.112, .375, -.022], [.057, .125, .064]), .04);
  d = smin(d, l, .035);
  if (y < .3) { let b = cone(x, y, z, [.108, .24, -.014], [.108, .1, -.012], .054, .048); b = smin(b, ell(x, y, z, [.11, .052, -.03], [.043, .055, .052]), .03); b = smin(b, ell(x, y, z, [.116, .046, .075], [.05, .046, .115]), .04); d = smin(d, Math.max(b, .004 - y), .012); }
  return d;
}
// cores: base, filetes, destaque, viseira
const MINE = { id: 'dono', suit: 0x15161b, cap: 0x0d0e12, base: 'vec3(.011,.012,.016)', line: 'vec3(.5,.51,.53)', main: 'vec3(1.,.13,.012)', visor: 'vec3(.75,.16,.02)', boot: 'K' };
export const GUEST = { id: 'visita', suit: 0xc9c6bf, cap: 0xd4d1ca, base: 'vec3(.56,.55,.52)', line: 'vec3(.02,.025,.035)', main: 'vec3(.012,.13,.5)', visor: 'vec3(.05,.3,.75)', boot: 'vec3(.02,.022,.03)' };
// marca da equipe Grip Racing, como no macacão de verdade: x, y de 0 a 1 em uma faixa 3 por 1
function brand() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 384; const x = c.getContext('2d'); x.lineJoin = 'round'; x.lineWidth = 48; x.strokeStyle = x.fillStyle = '#f00';
  const at = (dx, f) => { x.save(); x.transform(1, 0, -.2, 1, dx + 44, 14); x.beginPath(); f(); x.restore(); };
  at(24, () => { x.moveTo(232, 24); x.lineTo(60, 24); x.quadraticCurveTo(24, 24, 24, 60); x.lineTo(24, 164); x.quadraticCurveTo(24, 200, 60, 200); x.lineTo(214, 200); x.lineTo(214, 116); x.lineTo(118, 116); x.stroke(); });
  at(292, () => { x.moveTo(24, 224); x.lineTo(24, 24); x.lineTo(184, 24); x.quadraticCurveTo(216, 24, 216, 58); x.lineTo(216, 104); x.quadraticCurveTo(216, 138, 184, 138); x.lineTo(84, 138); x.moveTo(140, 138); x.lineTo(214, 224); x.stroke(); });
  at(562, () => { x.fillRect(0, 74, 50, 150); x.fillRect(0, 0, 50, 46); });
  at(642, () => { x.moveTo(24, 224); x.lineTo(24, 24); x.lineTo(196, 24); x.quadraticCurveTo(230, 24, 230, 58); x.lineTo(230, 112); x.quadraticCurveTo(230, 146, 196, 146); x.lineTo(74, 146); x.stroke(); });
  x.fillStyle = '#0f0'; x.fillRect(60, 296, 360, 12); x.save(); x.transform(1, 0, -.2, 1, 510, 344); x.font = '700 100px Saira, "Segoe UI", sans-serif'; x.fillText('RACING', 0, 0, 420); x.restore();
  const t = new T.CanvasTexture(c); t.anisotropy = 8; return t;
}
function fabric(L, text) {
  const m = painted({ color: L.suit, roughness: .5, metalness: 0, clearcoat: .3, clearcoatRoughness: .45 }, `uniform sampler2D mk;
      void mark(inout vec3 c,vec2 p,float w,float on){vec2 u=p/vec2(w,w*.375)+.5;vec4 t=texture2D(mk,u);float k=on*step(abs(u.x-.5),.5)*step(abs(u.y-.5),.5);c=mix(c,${L.main},t.r*k);c=mix(c,${L.line},t.g*k);}`, `
    vec3 K=${L.base},W=${L.line},O=${L.main};float y=vO.y;vec2 q=vec2(ax,y)-vec2(${SH[0]},${SH[1]});float al=q.x*${DX}+q.y*${DY},ac=q.x*${-DY}+q.y*${DX};
    float arm=st(.07,al)*st(.13,ax)*st(1.0,y),leg=1.-st(.93,y);
    float lt=.112+.03*smoothstep(1.15,1.32,y)-.012*smoothstep(1.05,.98,y),ls=.142-.016*smoothstep(.9,.3,y)-.042*smoothstep(.8,.96,y);
    float flank=st(lt,ax)*(1.-arm)*(1.-leg)*(1.-st(1.375,y)),und=(1.-st(-.03+.02*smoothstep(.16,.09,al),ac))*st(.09,al)*arm*(1.-st(.45,al)),side=st(ls,ax)*leg*st(.2,y);
    C=mix(C,O,max(max(flank,und),side));
    C=mix(C,W,ln(ax-lt,.004)*(1.-arm)*(1.-leg)*(1.-st(1.375,y)));C=mix(C,W,ln(ax-ls,.004)*leg*st(.2,y));
    float e=ax-.112-(1.47-y)*.42,ep=st(1.408,y)*(1.-st(.21,ax));C=mix(C,O,st(.004,e)*(1.-st(.034,e))*ep);C=mix(C,W,st(-.012,e)*(1.-st(.0,e))*ep);
    C=mix(C,K*.6,ln(ax,.0025)*st(1.03,y)*(1.-st(1.47,y))*st(0.,vO.z));C=mix(C,vec3(.03,.031,.036),ln(y-1.008,.02));C=mix(C,K*.4,ln(y-1.03,.002)+ln(y-.986,.002));C=mix(C,W,bx(vec2(ax,y),vec2(0.,1.008),vec2(.024,.011),.004)*st(0.,vO.z));
    float fr=st(0.,vO.z);mark(C,vec2(vO.x,y-1.303),.262,fr*(1.-arm));mark(C,vec2(vO.x,y-1.512),.088,fr);
    mark(C,vec2(-vO.z*sign(vO.x),.122-al),.092,arm*st(.0,ac));
    float boot=1.-st(.215,y);C=mix(C,${L.boot},boot);C=mix(C,O,ln(y-.2,.006));C=mix(C,W,(1.-st(.018,y)));rgh=mix(rgh,.36,boot);`);
  const mk = { value: text || brand() }, base = m.onBeforeCompile;
  m.onBeforeCompile = s => {                       // dobras do tecido nas articulações
    base(s); s.uniforms.mk = mk; s.fragmentShader = s.fragmentShader.replace('void main() {', `float gs(float v,float c,float w){v=(v-c)/w;return exp(-v*v);}
      float fold(vec3 p){float x=abs(p.x),t=atan(p.x-sign(p.x)*.1,p.z),al=(x-${SH[0]})*${DX}+(p.y-${SH[1]})*${DY},arm=smoothstep(.02,.08,al)*smoothstep(.15,.2,x),w=sin(p.x*31.+p.y*17.)*.9+sin(p.z*43.+p.y*9.)*.8;
        float h=gs(al,.285,.075)*sin(al*150.+w*1.5+p.z*26.)*arm+gs(al,.48,.05)*sin(al*210.+w)*.6*arm;
        h+=(gs(p.y,.5,.085)*sin(p.y*125.+w*1.6+t)+gs(p.y,.25,.06)*sin(p.y*170.+w*1.3)*1.1+gs(p.y,.86,.06)*sin(p.y*95.+x*70.+w))*(1.-smoothstep(.93,.98,p.y));
        h+=gs(p.y,1.09,.07)*sin(p.y*120.+w*1.5+x*22.)*.8*(1.-arm);return h*.0022+sin(p.x*23.+p.y*31.)*sin(p.z*37.-p.y*13.)*.0011;}
      void main() {`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {float h0=fold(vO);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 dh=vec2(dFdx(h0),dFdy(h0));vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt)*normal-gr);}`);
  }; m.customProgramCacheKey = () => 'macacao' + L.id; m.userData.mk = mk; return m;
}
// capacete fechado; origem no centro da cabeça
const helmet = (x, y, z) => { x = Math.abs(x); let d = ell(x, y, z, [0, .022, -.012], [.122, .132, .15]); d = smin(d, ell(x, y, z, [0, -.052, .052], [.094, .073, .098]), .06); d = smin(d, ell(x, y, z, [.05, -.05, -.05], [.066, .075, .08]), .05); d = smin(d, ell(x, y, z, [0, .085, -.135], [.055, .022, .05]), .03); return Math.max(d, -.104 - y); };
const shell = L => painted({ color: L.cap, roughness: .2 }, '', `vec3 K=${L.base},W=${L.line},O=${L.main};float a=abs(atan(vO.x,vO.z));
  float top=st(.05,vO.y);C=mix(C,O,st(.02,ax)*(1.-st(.05,ax))*top);C=mix(C,W,ln(ax-.0575,.0035)*top);
  float sw=vO.y+.05+.062*smoothstep(.5,2.6,a);C=mix(C,O,ln(sw,.013)*st(.62,a));C=mix(C,W,ln(sw+.021,.0035)*st(.62,a));C=mix(C,O,ln(vO.y+.09,.004));
  vec2 v=vec2(a,vO.y-.012+.012*a);float fr=bx(v,vec2(0.,0.),vec2(1.42,.05),.034),vi=bx(v,vec2(0.,0.),vec2(1.37,.044),.03);C=mix(C,vec3(.2,.205,.22),fr);
  C=mix(C,mix(vec3(.02,.012,.012),${L.visor},smoothstep(-.035,.05,vO.y)*.6),vi);rgh=mix(rgh,.05,vi);mtl=mix(mtl,.6,vi);
  C=mix(C,W*.35,bx(vec2(ax,vO.y),vec2(.036,-.066),vec2(.02,.006),.004)*st(.05,vO.z));C=mix(C,O,bx(v,vec2(1.36,0.),vec2(.07,.012),.01));`);
// luva: palma para -x, dedos para -y; curl fecha a mão
const glove = curl => (x, y, z) => {
  let d = cone(x, y, z, [0, .02, 0], [0, -.03, 0], .035, .034); d = smin(d, ell(x, y, z, [0, -.062, 0], [.019, .045, .042]), .02);
  for (let i = 0; i < 4; i++) { const w = (i - 1.5) * .0205, l = [.03, .036, .038, .031][i], c = curl * 1.5, a = [0, -.098, w], b = [-Math.sin(c) * l, -.098 - Math.cos(c) * l, w * 1.05], e = [b[0] - Math.sin(c * 1.9) * l * .9, b[1] - Math.cos(c * 1.9) * l * .9, w * 1.05]; d = smin(d, Math.min(cone(x, y, z, a, b, .0115, .0105), cone(x, y, z, b, e, .0105, .009)), .008); }
  return smin(d, Math.min(cone(x, y, z, [-.004, -.045, .034], [-.016 - curl * .012, -.082, .058 - curl * .02], .013, .012), cone(x, y, z, [-.016 - curl * .012, -.082, .058 - curl * .02], [-.022 - curl * .03, -.112, .056 - curl * .035], .012, .01)), .014);
};

const keys = a => p => { p = p - Math.floor(p); let i = 0; while (p > a[i + 1][0]) i++; const k = (p - a[i][0]) / (a[i + 1][0] - a[i][0]); return lerp(a[i][1], a[i + 1][1], k * k * (3 - 2 * k)) * Math.PI / 180; };
const HIP = keys([[0, 27], [.12, 24], [.32, 4], [.52, -13], [.62, -6], [.78, 24], [.9, 30], [1, 27]]), KNEE = keys([[0, 4], [.13, 17], [.38, 5], [.5, 12], [.62, 42], [.73, 62], [.87, 26], [.97, 4], [1, 4]]), FOOT = keys([[0, 2], [.09, -7], [.42, 11], [.61, -17], [.76, 2], [1, 2]]);

let parts;                                           // as formas são as mesmas para todo mundo: só o esqueleto e as cores mudam
export function* makeDriver(L = MINE, text) {
  const g = new T.Group(), bones = [], seg = [], S2 = [1, -1];
  const bone = (p, to, end, r, side = 0) => { const b = new T.Bone(); b.userData.p = p; b.position.set(...p); if (to) { const q = to.userData.p; b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); to.add(b); } bones.push(b); seg.push([p, end, r, side]); return b; };
  const m = (p, s) => [p[0] * s, p[1], p[2]];
  const hips = bone([0, .96, 0], null, [0, 1.0, 0], .14), spine = bone([0, 1.06, 0], hips, [0, 1.17, 0], .12), chest = bone([0, 1.22, 0], spine, [0, 1.42, 0], .13), neck = bone([0, 1.5, -.005], chest, [0, 1.56, 0], .062), head = bone([0, 1.585, .01], neck, [0, 1.75, 0], .1);
  const arms = S2.map(s => { const c = bone(m([.05, 1.44, -.01], s), chest, m([.14, 1.43, -.01], s), .062, s), up = bone(m(SH, s), c, m(EL, s), .058, s), low = bone(m(EL, s), up, m(WR, s), .045, s), hand = bone(m(WR, s), low, m([WR[0] + .05, WR[1] - .06, WR[2]], s), .036, s); return { s, c, up, low, hand }; });
  const legs = S2.map(s => { const up = bone(m(HP, s), hips, m(KN, s), .082, s), low = bone(m(KN, s), up, m(AN, s), .055, s), foot = bone(m(AN, s), low, m([.115, .045, .13], s), .046, s); return { s, up, low, foot }; });
  const G = parts?.G || (yield* skin(body, [-.6525, -.012, -.17], [.6525, 1.6, .215], .0145, true)), pos = G.attributes.position, si = [], sw = [];
  if (!parts) for (let i = 0; i < pos.count; i++) {
    if (i % 250 === 0) yield;
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), w = seg.map(([a, b, r, s], j) => s && x * s < -.004 ? [j, 0] : [j, Math.exp(-Math.max(0, cone(x, y, z, a, b, r, r) + .004) / .017)]).sort((a, b) => b[1] - a[1]).slice(0, 4), t = w.reduce((a, b) => a + b[1], 0) || 1;
    w.forEach(q => { si.push(q[0]); sw.push(q[1] / t); });
  }
  if (!parts) G.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); if (!parts) G.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
  const mesh = new T.SkinnedMesh(G, fabric(L, text)); mesh.add(hips); mesh.frustumCulled = false; g.add(mesh); g.updateMatrixWorld(true); mesh.bind(new T.Skeleton(bones));
  const capG = parts?.capG || (yield* skin(helmet, [-.144, -.12, -.2], [.144, .17, .165], .008, true)), cap = new T.Mesh(capG, shell(L)); cap.position.set(0, .068, .012); cap.scale.setScalar(1.07); head.add(cap);
  const black = new T.MeshPhysicalMaterial({ color: 0x15171c, roughness: .55, clearcoat: .2 }), hand = c => skin(glove(c), [-.1, -.19, -.06], [.05, .06, .085], .006);
  const open = parts?.open || (yield* hand(.12)), shut = parts?.shut || (yield* hand(.82)), soft = parts?.soft || (yield* hand(.38)); parts ||= { G, capG, open, shut, soft };
  arms.forEach(a => { a.grip = new T.Group(); a.grip.rotation.z = a.s * REST; a.hand.add(a.grip); a.twist = new T.Group(); a.twist.scale.x = a.s; a.grip.add(a.twist); a.glove = new T.Mesh(soft, black); a.twist.add(a.glove); a.fore = V(-DY, a.s * DX, 0).normalize(); a.hold = new T.Object3D(); a.hold.position.set(-.03, -.09, 0); a.twist.add(a.hold); });
  black.side = T.DoubleSide;
  const q = new T.Quaternion(), Zx = V(0, 0, 1), y0 = hips.position.y;

  // d: metros andados; go: 1 andando, 0 parado; up: 0 braços soltos, 1 comemorando; climb: subindo degrau
  // duck: 1 agachado, saindo do carro
  function pose(d, go, up, climb, t, duck = 0) {
    const c = d / 1.36, low = legs.map((l, i) => {
      const p = c + i * .5, lift = climb * Math.max(0, Math.sin((p - Math.floor(p) - .5) * 2 * Math.PI)), h = (HIP(p) + lift * .55) * go + (1 - go) * (i ? .05 : -.02) + duck * 1.3, k = (KNEE(p) + lift * .5) * go + (1 - go) * (i ? .1 : .02) + duck * 2.05, f = FOOT(p) * go * (1 - duck) + (1 - go * (1 - duck)) * -(h - k);
      l.up.rotation.set(-h, 0, (1 - go) * l.s * .075); l.low.rotation.x = k; l.foot.rotation.set(-f, (1 - go) * l.s * .22, 0);
      const a = h - k + f, y = -L1 * Math.cos(h) - L2 * Math.cos(h - k); return Math.min(y - .09 * Math.cos(a) - .055 * Math.sin(a), y - .09 * Math.cos(a) + .155 * Math.sin(a));
    });
    const sway = Math.sin(c * 2 * Math.PI), breath = Math.sin(t * 1.7) * (1 - go), cheer = up * Math.sin(t * 4.6) * clamp((20.2 - t) / 3, 0, 1);
    hips.position.y = y0 - .935 - Math.min(...low) + .002; hips.position.x = -.014 * sway * go + .018 * (1 - go); hips.rotation.set(.03 * go, .1 * Math.cos(c * 2 * Math.PI) * go, .03 * sway * go - .03 * (1 - go));
    spine.rotation.set(duck * .55 + .045 * go - .03 * up, -.08 * Math.cos(c * 2 * Math.PI) * go, .03 * (1 - go) - .02 * sway * go); chest.rotation.set(breath * .012 - .05 * up, -.12 * Math.cos(c * 2 * Math.PI) * go, up * .05);
    neck.rotation.set(-duck * .3, .06 * Math.cos(c * 2 * Math.PI) * go, 0); head.rotation.set(-.05 * go - .04 * up, -up * .32, up * .03);
    arms.forEach(a => {
      const swing = a.s * Math.cos(c * 2 * Math.PI) * go, cup = a.s > 0;            // braço contrário à perna
      const ab = cup ? lerp(.17, 2.62 + cheer * .05, up) : lerp(.17, 1.0 + cheer * .02, up), fwd = swing * .42 + (cup ? up * .1 : up * .28), bend = lerp(.28 + Math.max(0, swing) * .35, cup ? .1 : .3, up);
      a.c.rotation.z = a.s * (cup ? up * .42 : up * .08); a.up.rotation.set(-fwd, 0, a.s * (ab - REST - (cup ? up * .42 : up * .08)));
      a.low.quaternion.setFromAxisAngle(a.fore, -bend); if (cup) a.low.quaternion.premultiply(q.setFromAxisAngle(Zx, up * .42));
      a.twist.rotation.y = a.s * (cup ? up * -1.2 : lerp(.25, 2.3, up)); a.glove.geometry = up < .3 ? soft : cup ? shut : open;
    });
  }
  // saída do carro: quadros-chave no espaço do carro (x = para fora, y = altura, z = para a frente), pés resolvidos por cinemática inversa
  // [tempo, quadril x y z, giro (0 = olhando para a frente, 1 = para fora), inclinação do tronco, pescoço, pé de fora x y z, pé de dentro x y z, braços à frente, cotovelo, abertura]
  const EXIT = [
    [0, .36, .31, -.16, 0, -.66, .5, .46, .39, .5, .27, .39, .5, .62, .75, .12],
    [.4, .37, .32, -.16, .22, -.5, .6, .7, .5, .3, .32, .4, .46, .6, .8, .2],
    [.75, .42, .35, -.18, .7, .3, .75, .98, .36, .05, .52, .5, .22, .6, .9, .3],
    [1.05, .5, .4, -.2, 1, .62, .55, 1.07, .13, -.1, .8, .46, -.14, .5, .8, .4],
    [1.35, .6, .45, -.2, 1, .72, .25, 1.09, .095, -.1, 1.04, .16, -.3, .55, .55, .5],
    [1.65, .74, .53, -.2, 1, .78, .1, 1.1, .095, -.1, 1.08, .095, -.3, .75, .4, .45],
    [2.05, 1.0, .76, -.2, 1, .5, -.05, 1.12, .095, -.1, 1.12, .095, -.3, .5, .45, .3],
    [2.45, 1.15, .955, -.2, 1, .04, 0, 1.15, .095, -.1, 1.15, .095, -.3, .05, .3, .17],
  ];
  const spline = (t, i) => { let k = 0; while (k < EXIT.length - 2 && t > EXIT[k + 1][0]) k++; const a = EXIT[k], b = EXIT[k + 1], h = b[0] - a[0], u = clamp((t - a[0]) / h, 0, 1), p = EXIT[k - 1] || a, n = EXIT[k + 2] || b, m0 = k ? (b[i] - p[i]) / (b[0] - p[0]) * h : 0, m1 = k < EXIT.length - 2 ? (n[i] - a[i]) / (n[0] - a[0]) * h : 0, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[i] + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b[i] + (u3 - u2) * m1; };
  const set = (b, w, x, y, z) => b.quaternion.slerp(q.setFromEuler(eu.set(x, y, z)), w), eu = new T.Euler();
  // w: quanto da saída vale sobre a pose de andar; devolve onde fica o corpo no espaço do carro
  function exit(t, w) {
    const K = EXIT[0].map((_, i) => i ? spline(t, i) : 0), sc = g.scale.x, a = K[4] * Math.PI / 2, F = [Math.sin(a), Math.cos(a)], side = [Math.cos(a), -Math.sin(a)];
    hips.position.y = lerp(hips.position.y, K[2] / sc + .025, w); hips.position.x *= 1 - w; set(hips, w, K[5] * .25, 0, 0); set(spine, w, K[5] * .4, 0, 0); set(chest, w, K[5] * .35, 0, 0); set(neck, w, -K[5] * .35 + K[6] * .5, 0, 0); set(head, w, -K[5] * .3 + K[6] * .5, 0, 0);
    legs.forEach((l, i) => {                          // de fora: a perna esquerda (lado +x do corpo) sai primeiro
      const o = i ? 10 : 7, dx = (K[o] - K[1]) / sc, dz = (K[o + 2] - K[3]) / sc, f = dx * F[0] + dz * F[1], s = dx * side[0] + dz * side[1] - l.s * .092, dn = (K[2] - K[o + 1]) / sc, r = clamp(Math.hypot(f, dn), .2, L1 + L2 - .004);
      const kn = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - r * r) / (2 * L1 * L2), -1, 1)), h = Math.atan2(f, dn) + Math.acos(clamp((L1 * L1 + r * r - L2 * L2) / (2 * L1 * r), -1, 1)), hp = K[5] * .25;
      set(l.up, w, -h - hp, 0, clamp(s / r, -.5, .5)); set(l.low, w, kn, 0, 0); set(l.foot, w, h - kn, 0, 0);
    });
    arms.forEach(m => { m.c.quaternion.slerp(q.identity(), w); const back = m.s > 0 ? a / 1.57 : 0; set(m.up, w, -K[13] - .45 * back * clamp((2.3 - t) * 2, 0, 1), 0, m.s * (lerp(K[15], .12, back) - REST));   // o braço do lado da lataria vai no joelho
      m.low.quaternion.slerp(q.setFromAxisAngle(m.fore, -K[14]), w); });
    return { x: K[1], z: K[3], yaw: a };
  }
  // empurra a porta com a mão direita
  function push(w) { if (w <= 0) return; const m = arms[1]; set(m.up, w, -1.15, 0, m.s * (.32 - REST)); m.low.quaternion.slerp(q.setFromAxisAngle(m.fore, -.3), w); if (w > .4) m.glove.geometry = open; set(chest, w * .8, .08, .18, 0); }
  // leva a mão i até um ponto do mundo (cotovelo resolvido por cinemática inversa), com a palma virada para n
  const A = V(), B = V(), D = V(), N = V(), Q2 = new T.Quaternion(), LU = .285, LF = .255;
  function reach(i, target, n, w, back = .25, down = 1) {
    if (w <= 0) return; const m = arms[i], dir = V(m.s * DX, DY, 0).normalize(), was = [m.up.quaternion.clone(), m.low.quaternion.clone()];
    g.updateMatrixWorld(true); A.copy(target); m.c.worldToLocal(A).sub(m.up.position); const d = clamp(A.length(), .12, LU + LF - .006); A.normalize();
    const a = (LU * LU - LF * LF + d * d) / (2 * d), h = Math.sqrt(LU * LU - a * a); B.set(m.s * .35, -down, -back); B.addScaledVector(A, -B.dot(A)).normalize();
    D.copy(A).multiplyScalar(a).addScaledVector(B, h); N.copy(A).multiplyScalar(d).sub(D).normalize(); D.normalize();
    m.up.quaternion.setFromUnitVectors(dir, D); Q2.copy(m.up.quaternion).invert(); m.low.quaternion.setFromUnitVectors(dir, N.applyQuaternion(Q2));
    m.up.quaternion.slerpQuaternions(was[0], m.up.quaternion.clone(), w); m.low.quaternion.slerpQuaternions(was[1], m.low.quaternion.clone(), w); m.grip.updateWorldMatrix(true, false);
    N.copy(n).transformDirection(m.grip.matrixWorld.clone().invert()); let th = Math.atan2(N.z * m.s, -N.x * m.s) - m.twist.rotation.y; th = Math.atan2(Math.sin(th), Math.cos(th)); m.twist.rotation.y += th * w;
  }
  // olhar para o lado (y) e acenar com a cabeça (x)
  const nod = (x, y) => { head.rotation.x += x; head.rotation.y += y * .65; neck.rotation.y += y * .35; };
  return { g, pose, exit, push, reach, nod, fabric: mesh.material, hold: arms[0].hold };
}
