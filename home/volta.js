// A home em 3D: a volta no circuito, dirigida pela rolagem da página.
// Os textos (placas, pórticos, mapa e botão) vêm de ../script.js, nos dois idiomas.
import * as T from './three.js';
import { makeCar } from './carro.js';
import LOGOS from './logos.js';
import { makePodium, SCENE, PARTY } from './podio.js';


const txt = k => window.siteText('volta.' + k);
// placas da reta, do trabalho atual para trás: nome, ano de entrada, ano de saída (null = hoje), chave da descrição, chave do cargo
const FIRST = ['DOit', 'Scopus', 'ITag'];            // as três primeiras empresas dividem a última placa
const JOBS = [['PicPay', 2024, null, 'picpay', 'r1'], ['NAPP', 2022, 2024, 'napp', 'r2'], ['Getnet Brasil', 2021, 2022, 'getnet', 'r3'], [FIRST, 2013, 2021, 'inicio', 'r4']];
const years = ([, a, z]) => a === z ? `${a}` : `${a} ${txt('to')} ${z ?? txt('now')}`;

// cada seção do site é um ponto da volta: id, chave do nome no pórtico, número do setor, posição
const SECTORS = [['carreira', 's1', 1, .262], ['projetos', 's2', 2, .437], ['tecnologias', 's3', 3, .6]];
const FINISH = .965, PARK = .971, POD = .99, SIDE = 13.5, FACE = -.87;   // bandeirada, ponto em que a chegada começa e pódio
const LEN = 1200;                            // comprimento aproximado, em metros

// ------------------------------------------------------------ pista
const P = [[0,0,0],[0,0,-80],[0,0,-160],[0,0,-240],[0,1,-326],[34,3,-376],[88,5,-378],[122,7,-334],[112,8,-275],[146,9,-232],[196,8,-206],[204,6,-150],[158,4,-122],[106,3,-100],[96,3,-52],[128,3,-10],[120,2,44],[70,1,78],[12,0,68]];   // começa com a reta das empresas, de uns 300 m
const curve = new T.CatmullRomCurve3(P.map(p => new T.Vector3(...p)), true, 'centripetal');
curve.arcLengthDivisions = 1200;
const UP = new T.Vector3(0, 1, 0), mod = u => ((u % 1) + 1) % 1;
function frame(u) {
  const p = curve.getPointAt(mod(u)), t = curve.getTangentAt(mod(u));
  return { p, t, s: new T.Vector3().crossVectors(t, UP).normalize() };   // s = direita
}
const at = (f, x, y = 0, z = 0) => f.p.clone().addScaledVector(f.s, x).addScaledVector(UP, y).addScaledVector(f.t, z);

// ------------------------------------------------------------ cena
const canvas = document.getElementById('c');
export function start() {
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.25;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 900);
  scene.fog = new T.FogExp2(0x1b1c26, .0068);

  // céu: resto de pôr do sol que vai apagando ao longo da volta
  const sky = new T.Mesh(new T.SphereGeometry(700, 32, 20), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: { k: { value: 0 } },
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform float k;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      void main(){float y=max(d.y,0.);vec3 top=mix(vec3(.035,.06,.12),vec3(.012,.018,.04),k);
      vec3 mid=mix(vec3(.20,.16,.21),vec3(.04,.055,.095),k);vec3 low=mix(vec3(.95,.34,.10),vec3(.22,.10,.07),k);
      vec3 c=mix(low,mid,smoothstep(0.,.16,y));c=mix(c,top,smoothstep(.10,.55,y));
      vec2 q=vec2(atan(d.z,d.x)*60.,d.y*70.),g=floor(q),o=fract(q)-.5;float s=step(.985,h(g))*(1.-smoothstep(.05,.16,length(o*vec2(sqrt(1.-y*y),1.))))*smoothstep(.12,.4,y)*(.25+.75*k);
      gl_FragColor=vec4(c+s*.7,1.);}`
  }));
  scene.add(sky);

  scene.add(new T.HemisphereLight(0x93a4d0, 0x2a1c16, .95));
  const sun = new T.DirectionalLight(0xffa066, 1.5); sun.position.set(-60, 26, -120); scene.add(sun);

  const M = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .85, ...o });
  const glow = (color, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k), toneMapped: false });

  // entrada dos boxes: onde a pista vira à direita, o carro segue em frente até a garagem
  const PIT = SECTORS[2][3] + .002, pit = (() => {
    const f = frame(PIT), g = frame(PIT + .012), y = f.t.y; const q = (d, x, k) => { const p = at(f, x, 0, 0).add(f.t.clone().setY(0).normalize().multiplyScalar(d)); p.y = f.p.y + y * k; return p; };
    return { q, f, g };
  })();
  const yard = i => i / N > POD - .026 && i / N < POD + .011, podAt = at(frame(POD), SIDE);
  const gapAt = i => i / N > PIT + .006 && i / N < PIT + .058;
  // faixa contínua que acompanha a pista, entre as distâncias a e b do eixo
  const N = 1100;
  const F = Array.from({ length: N + 1 }, (_, i) => frame(i / N));
  const bend = F.map((f, i) => { const g = F[(i + 6) % N]; return f.t.clone().cross(g.t).y; });
  function strip(a, b, y, mat, o = {}) {
    const v = [], uv = [], ix = [], col = []; let n = 0;
    for (let i = 0; i <= N; i++) {
      const A = typeof a === 'function' ? a(i) : a, B = typeof b === 'function' ? b(i) : b;
      const p = at(F[i], A, y), q = at(F[i], B, o.y2 ?? y);
      v.push(p.x, p.y, p.z, q.x, q.y, q.z); uv.push(0, i / N * LEN / 8, 1, i / N * LEN / 8);
      if (o.color) { const c = o.color(i); col.push(...c, ...c); }
      if (i < N && (!o.skip || !o.skip(i))) ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      n += 2;
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    if (o.color) g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.setIndex(ix); g.computeVertexNormals(); mat.side = T.DoubleSide; const m = new T.Mesh(g, mat); scene.add(m); return m;
  }
  function paint(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }

  const asphalt = paint(256, 256, (x, w, h) => {
    x.fillStyle = '#3c3f46'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const g = 38 + Math.random() * 50 | 0; x.fillStyle = `rgba(${g},${g},${g + 6},.55)`; x.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6); }
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(.25, '#0000'); g.addColorStop(.42, '#0009'); g.addColorStop(.58, '#0009'); g.addColorStop(.75, '#0000'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  asphalt.wrapS = asphalt.wrapT = T.RepeatWrapping;
  strip(-24, 24, -.35, M(0x10151a, { roughness: 1 }));
  strip(-14, 14, -.12, M(0x1b2420, { roughness: 1 }));
  strip(-6.5, 6.5, 0, M(0xffffff, { map: asphalt, roughness: .62 }));
  strip(-6.35, -6.1, .012, M(0xe8e6e0), { skip: i => gapAt(i) }); strip(6.1, 6.35, .012, M(0xe8e6e0), { skip: yard });
  strip(6.3, 26, .022, M(0x343841, { roughness: .8 }), { skip: i => !yard(i) }); strip(26, 26, 0, M(0xb9bec8, { metalness: .5, roughness: .4 }), { y2: .85, skip: i => !yard(i) });   // pátio do pódio, fora da pista
  const curb = i => (Math.floor(i / 2) % 2 ? [1, .28, .03] : [.92, .9, .87]);
  strip(-7.7, -6.5, .02, M(0xffffff, { vertexColors: true }), { color: curb, skip: i => Math.abs(bend[i]) < .07 || gapAt(i) });
  strip(6.5, 7.7, .02, M(0xffffff, { vertexColors: true }), { color: curb, skip: i => Math.abs(bend[i]) < .07 || yard(i) });
  // traçado ideal: abre, fecha na curva, abre
  const smooth = bend.map((_, i) => { let s = 0; for (let k = -26; k <= 26; k++) s += bend[(i + k + N) % N]; return s / 53; });
  const line = i => T.MathUtils.clamp(-smooth[i % N] * 24, -3.6, 3.6);
  const xAt = u => { const i = mod(u) * N, a = Math.floor(i); return T.MathUtils.lerp(line(a), line(a + 1), i - a); };
  const x0 = xAt(PIT), pc = new T.CatmullRomCurve3([pit.q(0, x0, 0), pit.q(12, x0 - .3, 12), pit.q(26, x0 - 2.2, 22), pit.q(42, x0 - 4.2, 28), pit.q(56, x0 - 4.6, 29), pit.q(66, x0 - 4.6, 29)], false, 'centripetal'), PL = pc.getLength(), PEND = PIT + PL / LEN;
  // caminho do carro: a pista, menos no trecho em que ele entra nos boxes
  const inPit = u => u > PIT && u < PEND + .06;
  function way(u) {
    if (!inPit(u)) return frame(u);
    const d = (u - PIT) * LEN, k = Math.min(1, d / PL), p = pc.getPointAt(k), t = pc.getTangentAt(k); if (d > PL) p.addScaledVector(t, d - PL);
    return { p, t, s: new T.Vector3().crossVectors(t, UP).normalize() };
  }
  const xw = u => inPit(u) ? 0 : xAt(u);
  const nearPit = (p, d) => { for (let k = 0; k <= 1; k += .05) if (pc.getPointAt(k).distanceTo(p) < d) return true; return false; };
  strip(i => line(i) - .09, i => line(i) + .09, .03, glow(0xff7a1a, 1.25));
  // muros e guard-rail
  strip(-11.5, -11.5, 0, M(0xb9bec8, { metalness: .5, roughness: .4 }), { y2: .85, skip: gapAt }); strip(11.5, 11.5, 0, M(0xb9bec8, { metalness: .5, roughness: .4 }), { y2: .85, skip: yard });

  // chão e morros
  const ground = new T.Mesh(new T.CircleGeometry(690, 40), M(0x0c1013, { roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -3; scene.add(ground);
  for (const [r, h, c, sd] of [[480, 46, 0x141621, 1], [390, 26, 0x0d1018, 7]]) {
    const v = [], ix = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, y = h * (.35 + .3 * Math.sin(a * 5 + sd) + .22 * Math.sin(a * 11 + sd * 2) + .13 * Math.sin(a * 23)); v.push(Math.cos(a) * r + 95, -4, Math.sin(a) * r - 150, Math.cos(a) * r + 95, Math.max(3, y), Math.sin(a) * r - 150); if (i < 120) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); scene.add(new T.Mesh(g, new T.MeshBasicMaterial({ color: c, side: T.DoubleSide, fog: false })));
  }

  // postes de luz, com halo e poça de luz no asfalto
  const halo = paint(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.18, '#ffffff88'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const add = (color, opacity) => ({ map: halo, color, opacity, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false });
  const n = 46, pole = new T.InstancedMesh(new T.CylinderGeometry(.09, .14, 9, 6), M(0x3a3f49, { metalness: .6, roughness: .5 }), n), lamp = new T.InstancedMesh(new T.BoxGeometry(1.8, .12, .5), glow(0xfff0d6, 1.7), n), pool = new T.InstancedMesh(new T.PlaneGeometry(22, 22).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ ...add(0xffd9a8, .3), polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), n), o3 = new T.Object3D();
  for (let i = 0; i < n; i++) {
    const f = frame((i + .5) / n), s = i % 2 && (i + .5) / n > .25 ? 1 : -1; o3.rotation.set(0, Math.atan2(f.t.x, f.t.z), 0); o3.scale.set(1, 1, 1); if (nearPit(at(f, 12.4 * s), 13) || (s > 0 && yard((i + .5) / n * N))) { o3.scale.setScalar(0); o3.updateMatrix(); for (const m of [pole, lamp, pool]) m.setMatrixAt(i, o3.matrix); continue; }
    o3.position.copy(at(f, 12.4 * s, 4.5)); o3.updateMatrix(); pole.setMatrixAt(i, o3.matrix);
    o3.position.copy(at(f, 11.2 * s, 9)); o3.updateMatrix(); lamp.setMatrixAt(i, o3.matrix);
    o3.position.copy(at(f, 4 * s, .06)); o3.lookAt(o3.position.clone().add(f.t)); o3.scale.set(.62, 1, .5); o3.updateMatrix(); pool.setMatrixAt(i, o3.matrix);
    const h = new T.Sprite(new T.SpriteMaterial(add(0xffe2ba, .55))); h.position.copy(at(f, 11.2 * s, 9)); h.scale.setScalar(5); scene.add(h);
  }
  pole.frustumCulled = lamp.frustumCulled = pool.frustumCulled = false; scene.add(pole, lamp, pool);

  // árvores em silhueta
  const tree = new T.InstancedMesh(new T.ConeGeometry(2.4, 9, 7), M(0x141d1b, { roughness: 1 }), 260); let q = 0;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  while (q < 260) { const f = frame(rnd()), p = at(f, (rnd() < .5 ? -1 : 1) * (19 + rnd() * 42), 0); if (F.every((g, i) => i % 12 || g.p.distanceTo(p) > 17) && !nearPit(p, 27) && podAt.distanceTo(p) > 21) { const s = .6 + rnd() * .9; o3.position.set(p.x, p.y + 4 * s - 1, p.z); o3.rotation.set(0, 0, 0); o3.scale.set(s, s * (.8 + rnd() * .5), s); o3.updateMatrix(); tree.setMatrixAt(q++, o3.matrix); } }
  tree.frustumCulled = false; scene.add(tree);

  // ---------------------------------------------------------- túneis: um depois de cada pórtico, onde o conteúdo da seção aparece
  {
    const prof = (w, h, r) => { const p = [[-w, -.4], [-w, h]]; for (let k = 1; k < 14; k++) { const a = Math.PI * (1 - k / 14); p.push([Math.cos(a) * w, h + Math.sin(a) * r]); } p.push([w, h], [w, -.4]); return p; };
    const inner = prof(9, 3.4, 4), outer = prof(10.6, 3.8, 5);
    const wall = paint(256, 256, (x, w, h) => { x.fillStyle = '#6d727c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 3500; i++) { const g = 85 + Math.random() * 55 | 0; x.fillStyle = `rgba(${g},${g},${g + 8},.4)`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.fillStyle = '#2b2f37'; x.fillRect(0, 0, w, 5); }); wall.wrapS = wall.wrapT = T.RepeatWrapping;
    const mIn = M(0x8f8a86, { map: wall, side: T.DoubleSide, emissive: 0x3a2a20, emissiveIntensity: .5 }), mOut = M(0x151b1e, { side: T.DoubleSide, roughness: 1 }), conc = M(0x3d424c, { roughness: .8 });
    const sweep = (pr, a, b, mat) => {
      const n = Math.ceil((b - a) * LEN / 1.6), v = [], uv = [], ix = [], m = pr.length;
      for (let i = 0; i <= n; i++) { const f = frame(a + (b - a) * i / n); pr.forEach(([x, y], k) => { const p = at(f, x, y); v.push(p.x, p.y, p.z); uv.push(k / 4, (b - a) * LEN * i / n / 6); if (i < n && k < m - 1) { const q = i * m + k; ix.push(q, q + 1, q + m, q + 1, q + m + 1, q + m); } }); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); scene.add(new T.Mesh(g, mat));
    };
    // boca do túnel: parede com o arco vazado e um contorno aceso
    const face = new T.Shape([[-24, -1], [-24, 3.5], [-13, 9.6], [13, 9.6], [24, 3.5], [24, -1]].map(p => new T.Vector2(...p))); face.holes.push(new T.Path(inner.slice().reverse().map(p => new T.Vector2(...p))));
    const fg = new T.ExtrudeGeometry(face, { depth: 1, bevelEnabled: false }), rim = new T.TubeGeometry(new T.CatmullRomCurve3(prof(9.25, 3.4, 4.2).slice(1, -1).map(([x, y]) => new T.Vector3(x, y, 0)).concat([new T.Vector3(9.25, .1, 0)]).reverse().concat([new T.Vector3(-9.25, .1, 0)]), false, 'centripetal'), 80, .1, 6), hot = glow(0xff7a1a, 1.5);
    const mouth = (u, back) => { const g = new T.Group(); g.add(new T.Mesh(fg, conc)); const e = new T.Mesh(rim, hot); e.position.z = back ? -.1 : 1.1; g.add(e); place(g, u); };
    const S = SECTORS.map(x => x[3]), tubes = [[S[0] + .013, S[1] - .046], [S[1] + .013, S[2] - .046], [FINISH - .125, FINISH - .046]];
    const dash = new T.BoxGeometry(.34, .1, 2.6), bulbs = [];
    for (const [a, b] of tubes) { sweep(inner, a, b, mIn); sweep(outer, a, b, mOut); mouth(a); mouth(b, true); for (let q = a + .002; q < b - .001; q += 6 / LEN) bulbs.push(q); }
    const lum = (mat, geo, x, y) => { const m = new T.InstancedMesh(geo, mat, bulbs.length * 2); bulbs.forEach((q, i) => { const f = frame(q); [-1, 1].forEach((sd, k) => { o3.position.copy(at(f, x * sd, y)); o3.scale.set(1, 1, 1); o3.rotation.set(0, 0, 0); o3.lookAt(o3.position.clone().add(f.t)); o3.updateMatrix(); m.setMatrixAt(i * 2 + k, o3.matrix); }); }); m.frustumCulled = false; scene.add(m); };
    lum(glow(0xffd9ae, 1.9), dash, 5.6, 6.35); lum(hot, new T.BoxGeometry(.06, .1, 5.2), 8.93, .75);
    lum(new T.MeshBasicMaterial({ ...add(0xffb070, .3), polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), new T.PlaneGeometry(9, 8).rotateX(-Math.PI / 2), 3.6, .05);
    const inside = i => tubes.some(([a, b]) => i / N > a && i / N < b); for (const k of [-1, 1]) strip(7.7 * k, 9 * k, .1, M(0x4a4e57), { skip: i => !inside(i) });
  }

  // ---------------------------------------------------------- pórticos
  const FONT = 'Saira, "Segoe UI", sans-serif';
  const box = (w, h, d, mat, x, y, z, to) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); to.add(m); return m; };
  function place(g, u) { const f = frame(u); g.position.copy(f.p); g.rotation.y = Math.atan2(-f.t.x, -f.t.z); scene.add(g); return g; }  // -z = para a frente
  const signs = [], gates = [];
  function gantry(u, hot, draw) {
    const g = new T.Group(), steel = M(0x59606c, { metalness: .6, roughness: .45 });
    for (const x of [-9.6, 9.6]) { box(.5, 9.4, .5, steel, x, 4.7, 0, g); box(.5, 9.4, .5, steel, x, 4.7, -1.4, g); }
    box(19.7, .4, 1.9, steel, 0, 9.3, -.7, g); box(19.7, .4, 1.9, steel, 0, 5.6, -.7, g);
    box(19.2, 3.4, .3, M(hot ? 0xff7a1a : 0x14181f), 0, 7.45, -.1, g);
    const face = g.userData.face = new T.Mesh(new T.PlaneGeometry(18.9, 3.15), new T.MeshBasicMaterial({ toneMapped: false })); face.position.set(0, 7.45, .07); g.add(face);
    box(18.9, .1, .12, glow(hot ? 0xffffff : 0xff7a1a, 1.4), 0, 5.75, .3, g);
    gates.push({ u, m: face.material }); signs.push(() => { face.material.map = paint(1512, 252, draw); face.material.needsUpdate = true; });
    return place(g, u);
  }
  const arches = SECTORS.map(([, name, n, u], i) => { const hot = i === 2; return gantry(u, hot, (x, w, h) => {
    x.fillStyle = hot ? '#ff7a1a' : '#11151b'; x.fillRect(0, 0, w, h); x.fillStyle = hot ? '#17100a' : '#f6f2ec'; x.textBaseline = 'middle';
    x.font = `750 168px ${FONT}`; x.fillText(txt(name), 60, h / 2 + 10); x.textAlign = 'right'; x.font = `600 92px ${FONT}`; x.fillStyle = hot ? '#17100a' : '#ff8a35'; x.fillText(`${txt('sector')} ${n}`, w - 60, h / 2 + 8); }); });
  // garagem dos boxes
  let moveBay = null, bayFar = false;
  {
    const lane = (a, b, y, mat, k0 = 0, k1 = 1) => { const n = 50, v = [], uv = [], ix = []; for (let i = 0; i <= n; i++) { const k = k0 + (k1 - k0) * i / n, p = pc.getPointAt(k), t = pc.getTangentAt(k), sd = new T.Vector3().crossVectors(t, UP).normalize(); for (const x of [a, b]) { const q = p.clone().addScaledVector(sd, x); v.push(q.x, q.y + y, q.z); } uv.push(0, k * PL / 8, 1, k * PL / 8); if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); mat.side = T.DoubleSide; scene.add(new T.Mesh(g, mat)); };
    lane(-26, 11, -.09, M(0x33363e, { roughness: .75 }), .16, 1); lane(-4.6, -4.45, -.05, M(0xe8e6e0), .3, .82); lane(4.45, 4.6, -.05, M(0xe8e6e0), .42, .82); lane(-.09, .09, -.03, glow(0xff7a1a, 1.2), 0, .97);
    const e = pc.getPointAt(1), t = pc.getTangentAt(1), g = new T.Group(); g.position.copy(e).addScaledVector(t, -7); g.rotation.y = Math.atan2(-t.x, -t.z); scene.add(g);   // z = 0 é a porta; o carro para 7 m para dentro
    const put = (w, h, d, mat, x, y, z) => box(w, h, d, mat, x, y, z, g), wall = M(0x4b515d, { roughness: .8 }), dk = M(0x1b1f27, { roughness: .8 }), hot = glow(0xff7a1a, 1.4), lit = glow(0xfff0dc, 2);
    put(46, .2, 28, M(0x3a3e47, { roughness: .7 }), 0, -.14, -3);
    for (let i = -2; i <= 2; i++) {
      if (i) { put(6.7, 4.2, .15, M(0x6a7180, { roughness: .6, metalness: .3 }), i * 7.5, 2.1, -.5); for (let y = .5; y < 4.2; y += .52) put(6.7, .05, .06, dk, i * 7.5, y, -.4); }
      put(6.7, .16, .1, i ? wall : hot, i * 7.5, 4.28, .12);
    }
    for (let i = -3; i < 3; i++) put(.8, 4.4, 1.2, wall, i * 7.5 + 3.75, 2.2, 0);
    put(38.4, 2.1, 11, wall, 0, 5.4, -5.1); put(39, .25, 13, dk, 0, 6.55, -4.4); put(38.4, .09, .1, hot, 0, 4.5, .45); put(38.4, 3.2, 8, M(0x2a2f39, { roughness: .5 }), 0, 8.2, -6.5); put(36, 1.5, .1, glow(0xffc98e, .75), 0, 8.2, -2.46); for (let x = -18; x <= 18; x += 3) put(.12, 1.6, .16, dk, x, 8.2, -2.42);
    // box aberto, como o da cena seguinte
    put(7, 4.4, .2, dk, 0, 2.2, -10.4); for (const x of [-3.5, 3.5]) put(.15, 4.4, 10.4, dk, x, 2.2, -5.2); put(6.8, .22, .06, hot, 0, 1.15, -10.26); for (const x of [-3.4, 3.4]) put(.05, .22, 9.8, hot, x, 1.15, -5.2); for (const z of [-2, -5, -8]) for (const x of [-1.7, 1.7]) put(1.9, .06, .14, lit, x, 4.3, z);
    for (const [x, h] of [[-2.6, 1.1], [-1.6, .85], [2.5, 1.2]]) put(.85, h, .5, M(0x353c49), x, h / 2, -9.9);
    const bay = new T.PointLight(0xffe2ba, 60, 17, 1.6); bay.position.set(0, 3.9, -4); g.add(bay); g.updateMatrixWorld(true); const home = bay.getWorldPosition(new T.Vector3()); scene.attach(bay);
    // a mesma luz atende a garagem e, depois, o pódio: ligar uma luz nova no meio do caminho travaria a imagem
    moveBay = far => { if (far === bayFar) return; bayFar = far; bay.position.copy(far ? pod.root.localToWorld(new T.Vector3(.4, 4.6, 3.6)) : home); bay.color.setHex(far ? 0xffe0bd : 0xffe2ba); bay.intensity = far ? 44 : 60; };
    const spill = new T.Mesh(new T.PlaneGeometry(12, 15).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ ...add(0xffb070, .5), polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); spill.position.set(0, .02, 3); g.add(spill);
    const nm = new T.Mesh(new T.PlaneGeometry(11, 1.35), new T.MeshBasicMaterial({ toneMapped: false })); nm.position.set(0, 5.35, .43); g.add(nm);
    signs.push(() => { nm.material.map?.dispose(); nm.material.map = paint(1408, 173, (x, w, h) => { x.fillStyle = '#ff7a1a'; x.fillRect(0, 0, w, h); x.fillStyle = '#17100a'; x.font = `750 124px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Rodrigo de Sousa', w / 2, h / 2 + 7); }); nm.material.needsUpdate = true; });
  }
  const pod = makePodium({ paint, signs, font: FONT, txt }); place(pod.root, POD); pod.root.translateX(SIDE); pod.root.rotateY(FACE); pod.root.updateMatrixWorld(true);
  setTimeout(() => pod.build().then(() => { const was = pod.root.visible; pod.warm(() => { pod.root.visible = true; R.compile(scene, cam); pod.root.visible = was; }); dirty = true; }), 1200);
  // placas à beira da pista: por onde passei, da empresa atual até a primeira
  const pics = Object.fromEntries(Object.entries(LOGOS).map(([k, src]) => [k, Object.assign(new Image(), { src })]));
  const boards = [];
  JOBS.forEach((j, i) => {
    const sd = 1, g = new T.Group(), b = new T.Group(); place(g, .04 + i * .055); b.position.set(sd * 15.6, 0, 0); b.rotation.y = -sd * .42; b.scale.setScalar(1.32); g.add(b);
    for (const x of [-3, 3]) box(.22, 2.6, .22, M(0x59606c, { metalness: .6, roughness: .45 }), x, 1, -.2, b);
    box(8.7, 4, .24, M(0x20242c), 0, 4, -.14, b);
    const face = new T.Mesh(new T.PlaneGeometry(8.5, 3.8), new T.MeshBasicMaterial({ toneMapped: false, color: 0xd6d6d6 })); face.position.set(0, 4, 0); b.add(face);
    const img = pics[j[0]], mix = Array.isArray(j[0]) && j[0];
    const pt = () => { face.material.map?.dispose(); face.material.map = paint(1020, 456, (x, w, h) => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#14171d'; x.fillRect(0, 316, w, 140); x.textBaseline = 'middle'; x.textAlign = 'center';
      if (mix) mix.forEach((n, m) => {
        const im = pics[n], cx = w * (m + .5) / 3; if (m) { x.fillStyle = '#c9ced8'; x.fillRect(w * m / 3 - 2, 70, 4, 176); x.fillStyle = '#14171d'; }
        if (im?.naturalWidth) { const k = Math.min(270 / im.naturalWidth, 150 / im.naturalHeight); x.drawImage(im, cx - im.naturalWidth * k / 2, 158 - im.naturalHeight * k / 2, im.naturalWidth * k, im.naturalHeight * k); } else { x.font = `750 82px ${FONT}`; x.fillText(n, cx, 164, 290); }
      });
      else if (img?.naturalWidth) { const k = Math.min(720 / img.naturalWidth, 200 / img.naturalHeight); x.drawImage(img, (w - img.naturalWidth * k) / 2, 158 - img.naturalHeight * k / 2, img.naturalWidth * k, img.naturalHeight * k); }
      else { x.font = `750 190px ${FONT}`; x.fillText(j[0], w / 2, 170); }
      x.fillStyle = '#f6f2ec'; x.font = `600 48px ${FONT}`; x.textAlign = 'left'; x.fillText(txt(j[4]), 32, 388, 640); x.textAlign = 'right'; x.fillStyle = '#ff8a35'; x.fillText(years(j), w - 32, 388, 300);
    }); face.material.needsUpdate = true; };
    boards.push({ g, face, u: .04 + i * .055, m: face.material, j, n: i + 1 });
    signs.push(pt); img?.decode().then(() => { pt(); dirty = true; }, () => {});
  });
  // faixa com todas as empresas no pórtico da Carreira
  box(19.2, 2, .2, M(0x20242c), 0, 4.5, -.1, arches[0]);
  const row = new T.Mesh(new T.PlaneGeometry(18.9, 1.8), new T.MeshBasicMaterial({ toneMapped: false, color: 0xe4e4e4 })); row.position.set(0, 4.5, .03); arches[0].add(row);
  const drawRow = () => { row.material.map?.dispose(); row.material.map = paint(2268, 216, (x, w, h) => {
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#14171d'; x.textBaseline = 'middle'; x.font = `700 84px ${FONT}`;
    const all = JOBS.flatMap(j => j[0]).map(n => { const im = pics[n]; if (!im?.naturalWidth) return { n, w: x.measureText(n).width }; const k = Math.min(330 / im.naturalWidth, 128 / im.naturalHeight); return { im, w: im.naturalWidth * k, h: im.naturalHeight * k }; });
    const gap = (w - all.reduce((a, e) => a + e.w, 0)) / (all.length + 1); let at = gap; for (const e of all) { e.im ? x.drawImage(e.im, at, (h - e.h) / 2, e.w, e.h) : x.fillText(e.n, at, h / 2 + 6); at += e.w + gap; }
  }); row.material.needsUpdate = true; };
  signs.push(drawRow); Promise.allSettled(Object.values(pics).map(i => i.decode())).then(() => { drawRow(); dirty = true; });
  const flag = (x, w, h, s) => { for (let a = 0; a * s < w; a++) for (let b = 0; b * s < h; b++) { x.fillStyle = (a + b) % 2 ? '#f6f2ec' : '#101318'; x.fillRect(a * s, b * s, s, s); } };
  gantry(FINISH, false, (x, w, h) => flag(x, w, h, 42));
  const fl = new T.Mesh(new T.PlaneGeometry(12.2, 2.8).rotateX(-Math.PI / 2), M(0xffffff, { map: paint(784, 180, (x, w, h) => flag(x, w, h, 45)) })); fl.position.y = .035; const fg = new T.Group(); fg.add(fl); place(fg, FINISH);

  // ---------------------------------------------------------- carro (modelado em carro.js)
  const car = makeCar(undefined, true), { wheels, steer } = car.userData;
  const halos = [];
  for (const x of [-.72, 0, .72]) { const r = new T.Sprite(new T.SpriteMaterial(add(0xff1a08, x ? .55 : .3))); r.position.set(x, .785, 2.36); r.scale.set(x ? 1 : 2.4, .5, 1); car.add(r); halos.push(r); }
  const shadow = new T.Mesh(new T.PlaneGeometry(3.4, 6).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: halo, color: 0x000000, transparent: true, opacity: .8, depthWrite: false })); shadow.position.y = .045; car.add(shadow);
  const beam = new T.SpotLight(0xfff1dc, 260, 60, .5, .75, 1.5); beam.position.set(0, .9, -2); beam.target.position.set(0, -.2, -22); car.add(beam, beam.target);
  const chase = new T.PointLight(0xffd8b0, 34, 16, 1.7); chase.position.set(-3.2, 4.2, 4.6); car.add(chase);
  scene.add(car);
  const env = new T.Scene(); env.background = new T.Color(0x1a1f2b); env.add(new T.HemisphereLight(0xffffff, 0x443322, 3)); for (const [x, y, z, c] of [[0, 6, 0, 0xffffff], [-7, 3, 2, 0xff8844], [6, 4, -4, 0x88aaff]]) box(5, .4, 8, glow(c, 4), x, y, z, env);
  scene.environment = new T.PMREMGenerator(R).fromScene(env, .04).texture; scene.environmentIntensity = .55;

  // ---------------------------------------------------------- painel: mapa e ano
  const map = document.getElementById('map');
  const pts = Array.from({ length: 141 }, (_, i) => curve.getPointAt(mod(i / 140))), X = pts.map(p => p.x), Z = pts.map(p => p.z);
  const bx = [Math.min(...X), Math.min(...Z)], sz = [Math.max(...X) - bx[0], Math.max(...Z) - bx[1]]; map.setAttribute('viewBox', `${bx[0]} ${bx[1]} ${sz[0]} ${sz[1]}`);
  const dd = 'M' + pts.map(p => p.x.toFixed(1) + ' ' + p.z.toFixed(1)).join('L');
  map.innerHTML = `<path d="${dd}" stroke="#ffffff59" stroke-width="9"/><path id="done" d="${dd}" stroke="#ff7a1a" stroke-width="9" pathLength="1" stroke-dasharray="0 2"/>`;
  map.insertAdjacentHTML('beforeend', [['s0', 0, 'topo'], ...SECTORS.map(([id, n, , v]) => [n, v, id]), ['s4', FINISH, 'contato']].map(([n, v, id]) => { const p = curve.getPointAt(v); return `<a href="#${id}" data-v="${v}" data-t="${n}"><title></title><circle class="alvo" cx="${p.x}" cy="${p.z}" r="19"/><circle class="pt" cx="${p.x}" cy="${p.z}" r="9"/><text x="${p.x + (id === 'projetos' || id === 'tecnologias' ? 26 : -26)}" y="${p.z + 10}" text-anchor="${id === 'projetos' || id === 'tecnologias' ? 'start' : 'end'}"></text></a>`; }).join('') + '<circle id="eu" r="13" fill="#fff"/>');
  const nameMap = () => map.querySelectorAll('a').forEach(a => { const n = txt(a.dataset.t); a.setAttribute('aria-label', n); a.querySelector('title').textContent = a.querySelector('text').textContent = n; }); nameMap();
  const done = map.querySelector('#done'), dot = map.querySelector('#eu'), spots = [...map.querySelectorAll('a')], bar = document.getElementById('bar');

  // rastro das lanternas, como em foto de longa exposição
  const TR = 26, trails = [-.72, .72].map(x => { const g = new T.BufferGeometry(), ix = [], c = []; for (let i = 0; i <= TR; i++) { const k = (1 - i / TR) ** 1.6; c.push(k, k * .07, k * .03, k, k * .07, k * .03); if (i < TR) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute('position', new T.BufferAttribute(new Float32Array((TR + 1) * 6), 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.frustumCulled = false; m.userData.x = x; scene.add(m); return m; });

  // ---------------------------------------------------------- rolagem -> posição na volta
  const secs = [...document.querySelectorAll('.et')], panels = [...document.querySelectorAll('.pa')]; let keys = [], covers = [], W = 0, H = 0, wide = true, dirty = true, quality = 1;
  let fov0 = 42;
  function size() {
    W = innerWidth; H = innerHeight; wide = W > 820;
    R.setPixelRatio(Math.min(devicePixelRatio, wide ? 1.6 : 1.5) * quality); R.setSize(W, H, false);
    cam.aspect = W / H; cam.fov = fov0 = wide ? 42 : 63; cam.setViewOffset(W, H, wide ? -W * .17 : 0, wide ? H * .045 : H * .19, W, H); cam.updateProjectionMatrix();
    // a cada seção o carro chega perto do pórtico; enquanto o painel cobre a tela, ele segue até a próxima
    const top = e => e.getBoundingClientRect().top + scrollY, U = [0, ...SECTORS.map(x => x[3]), PARK + .021]; keys = []; covers = panels.map(p => [top(p) - 60, top(p) + p.offsetHeight - H]);
    secs.forEach((e, i) => { const y = Math.max(0, top(e)); if (i > 1) keys.push({ y: Math.max(covers[i - 2][0] + 1, covers[i - 2][1]), u: U[i] - .062 }); keys.push({ y, u: i ? U[i] - .021 : 0 }); if (i && covers[i - 1]) keys.push({ y: covers[i - 1][0], u: i === 3 ? PEND : U[i] + .036 }); }); covers = covers.filter((_, i) => panels[i].id === 'boxes'); dirty = true;
  }
  const ease = t => t * t * (3 - 2 * t);
  function target() {
    const y = scrollY; let i = 0; while (i < keys.length - 2 && y > keys[i + 1].y) i++;
    const a = keys[i], b = keys[i + 1], t = T.MathUtils.clamp((y - a.y) / (b.y - a.y || 1), 0, 1); return a.u + (b.u - a.u) * ease(t);
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)'); let u = 0, last = 0, roll = 0, v = 0, brake = 0, pan = 0, see = null, intro = still.matches || location.hash || scrollY > 40 ? 0 : 1, px = 0, py = 0, mx = 0, my = 0;
  const dusk = q => { const w = mod(q); return Math.min(1, w * 1.35) * (1 - T.MathUtils.smoothstep(w, .97, .998)); };   // anoitece ao longo da volta
  // chegada: o carro vai para a vaga, a câmera para na frente do pódio
  const hud = document.getElementById('hud'); let ft = 0, blend = 0, gone = false; const podQ = new T.Quaternion(), camQ = new T.Quaternion(), look = new T.Matrix4();
  const V3 = T.Vector3, go1 = (dt, k) => 1 - Math.exp(-dt * k); let fin = null; const spin = new V3(), rot0 = new T.Quaternion(), dq = new T.Quaternion();   // giro da câmera, para a chegada continuar de onde ele estava
  const mark = () => { const l = pod.root.worldToLocal(car.position.clone()), q = pod.root.quaternion.clone().invert(), d = new V3(0, 0, -1).applyQuaternion(car.quaternion).applyQuaternion(q).setY(0).normalize(), v0 = T.MathUtils.clamp(v, 7, 20); fin = { plan: pod.plan(l.x, l.z, d, v0), cam: cam.position.clone(), rot: cam.quaternion.clone(), spin: spin.clone(), vel: d.clone().applyQuaternion(pod.root.quaternion).multiplyScalar(v0) }; };
  function finale(dt) {
    if (!fin) mark(); const e = ease(blend), T1 = fin.plan.time, T2 = T1 + .9, t = ft - T1 + 2.3, p = fin.plan.at(ft), sm = (a, b) => ease(T.MathUtils.clamp((ft - a) / (b - a), 0, 1));
    car.position.lerp(pod.root.localToWorld(new V3(p.x, .02, p.z)), e); podQ.setFromAxisAngle(UP, p.a).premultiply(pod.root.quaternion); car.quaternion.slerp(podQ, e);
    wheels.forEach(w => w.rotation.x += w.userData.dir * p.s / .345); steer.forEach(h => h.rotation.y = (h.position.x < 0 ? Math.PI : 0) + T.MathUtils.clamp(p.steer * 1.6, -.45, .45)); brake += (p.stop * .7 - brake) * go1(dt, 6);
    // câmera: segue em frente na velocidade do carro e assenta diante do pódio, sem parada no meio
    // fica perto do carro enquanto a porta abre e só depois acompanha quem pilota até o pódio
    const m = sm(T1 + 3.1, T1 + 7.6), n = sm(T1 - .4, T1 + 4.4), L = (a, b) => pod.root.localToWorld(new V3(...a).lerp(new V3(...b), m)), pos = wide ? L([1.1 + .3 * n + mx * .4, 1.65 - .08 * n - my * .2, 6.1 - .7 * n], [-3.4 + mx * .8, 1.95 - my * .3, 13]) : L([1.5, 1.6, 6.4 - .5 * n], [-.5, 1.9, 10.2]), to = wide ? L([4.75, .95, 2.3], [-2.2, 1.75, 0]) : L([4.75, .75, 2.3], [.1, 1.5, 0]);
    const k = Math.min(1, ft / T2), k2 = k * k, k3 = k2 * k, at0 = fin.cam.clone().addScaledVector(fin.vel, (k3 - 2 * k2 + k) * T2).lerp(pos, 3 * k2 - 2 * k3);
    const aim = car.position.clone().addScaledVector(UP, 1).lerp(to, sm(.5, T2)); const w = .45 * (1 - Math.exp(-ft / .45)); camQ.setFromAxisAngle(fin.spin.clone().normalize(), fin.spin.length() * w).multiply(fin.rot).slerp(podQ.setFromRotationMatrix(look.lookAt(at0, aim, UP)), sm(0, 1.8));
    cam.position.lerp(at0, e); cam.quaternion.slerp(camQ, e); car.userData.door(pod.update(t, dt) * e);
  }
  function draw(dt) {
    const f = way(u), x = xw(u), g = way(u + .004); car.position.copy(at(f, x, .02));
    const ahead = at(g, xw(u + .004), .02); car.lookAt(car.position.clone().multiplyScalar(2).sub(ahead));  // a frente é -z
    wheels.forEach(w => w.rotation.x = w.userData.dir * u * LEN / .345);
    const cv = way(u + .006).t.clone().cross(f.t).y; steer.forEach(h => h.rotation.y = (h.position.x < 0 ? Math.PI : 0) - T.MathUtils.clamp(cv * 2.2, -.4, .4));
    const b = way(u - (wide ? .0082 : .0092)), l = way(u + .013);
    const hero = Math.max(0, 1 - mod(u) / .03, 1 - (1 - mod(u)) / .03) * (1 - .85 * pan), side = hero * (wide ? 3.4 : 2.6);
    cam.position.copy(at(b, xw(u) * .75 - side, 2.45 - hero * .95, hero * 1.1 + 1.2)); if (!drive) pan *= .92;
    const aim = at(l, xw(u + .013) * .5 + pan * (wide ? 2.6 : 1.4), 1.9 - hero * .3 + pan * .5).lerp(car.position.clone().addScaledVector(UP, 1).addScaledVector(f.s, wide ? .75 : 0), hero * (wide ? .97 : .9));
    const nb = pan > .01 && boards.find(b => b.u > u + .008);
    if (nb) { const p = nb.face.getWorldPosition(new T.Vector3()).sub(cam.position).setLength(aim.distanceTo(cam.position)).add(cam.position); see = see ? see.lerp(p.sub(cam.position), go1(dt, 2)) : p.sub(cam.position); aim.lerp(see.clone().add(cam.position), pan * (wide ? .15 : .42)); } else see = null;
    cam.lookAt(aim); cam.rotateZ(roll);
    sky.position.copy(cam.position); sky.material.uniforms.k.value = dusk(u); sun.intensity = 1.5 * (1 - dusk(u)) + .15;
    done.setAttribute('stroke-dasharray', `${mod(u)} 2`); dot.setAttribute('cx', f.p.x); dot.setAttribute('cy', f.p.z);
    if (intro > 0) {                                  // abertura: a câmera sai da frente do carro e dá a volta nele
      const k = intro * intro * (3 - 2 * intro), o = cam.position.clone().sub(car.position).applyAxisAngle(UP, -2.5 * k); cam.position.copy(car.position).add(o); cam.position.y -= .5 * k;
      const q = cam.quaternion.clone(); cam.lookAt(car.position.clone().addScaledVector(UP, .75)); cam.quaternion.slerp(q, 1 - Math.min(1, k * 4));
    }
    if (mod(u) < .5) gone = false; pod.root.visible = mod(u) > .6 && !gone; moveBay(pod.root.visible && mod(u) > .8); boards.forEach(b => b.g.visible = !pod.root.visible);
    const fast = Math.min(1, Math.abs(v) / 80);
    if (!still.matches) {
      cam.translateX(mx * .5); cam.translateY(-my * .25 + Math.sin(performance.now() * .05) * .012 * fast);
      cam.fov = fov0 + 13 * fast; cam.updateProjectionMatrix();
      car.rotateX(T.MathUtils.clamp(brake * .02, -.012, .02)); car.rotateZ(T.MathUtils.clamp(-cv * v * .012, -.035, .035));
    }
    beam.intensity = 260 * (1 - .93 * (inPit(u) ? T.MathUtils.smoothstep((u - PIT) * LEN, PL - 24, PL - 6) : 0));   // farol baixo dentro da garagem
    if (blend > 0) finale(dt); else car.userData.door(0); hud.classList.toggle('podio', blend > 0);
    trails.forEach(m => { m.material.opacity = fast * .85; m.visible = fast > .03 && !blend; if (!m.visible) return; const p = m.geometry.attributes.position; for (let i = 0; i <= TR; i++) { const w = u - Math.sign(v || 1) * (.0019 + i / TR * .017 * fast), q = at(way(w), xw(w) + m.userData.x, .8); p.setXYZ(i * 2, q.x, q.y - .022, q.z); p.setXYZ(i * 2 + 1, q.x, q.y + .022, q.z); } p.needsUpdate = true; });
    halos.forEach(h => h.material.opacity = (h.scale.x > 2 ? .3 : .5) + Math.max(0, brake) * .5);
    gates.forEach(g => g.m.color.setScalar(T.MathUtils.lerp(.42, 1.12, T.MathUtils.smoothstep(u, g.u - .06, g.u - .025))));
    spots.forEach(a => a.classList.toggle('foi', mod(u) >= +a.dataset.v - .035)); bar.style.transform = `scaleX(${Math.min(1, mod(u) / FINISH)})`;
    if (!blend && dt) { dq.copy(rot0).invert().premultiply(cam.quaternion); const g = dq.w < 0 ? -2 : 2; spin.lerp(new V3(dq.x, dq.y, dq.z).multiplyScalar(g / dt).clampLength(0, .8), .5); } rot0.copy(cam.quaternion);
    R.render(scene, cam);
  }
  // acelerar: um clique e o carro dirige até a próxima parada; o conteúdo some durante o trajeto
  for (const b of document.querySelectorAll('.vai')) b.addEventListener('click', () => go(1));
  const gas = document.getElementById('gas'), gasA = gas.querySelector('b'), gasB = gas.querySelector('span'), STOPS = [['s0', 0], ...SECTORS.map(([, n, , w]) => [n, w - .021]), ['s4', PARK]];
  let slow = 0, seen = 0, drive = null, here = -1; const NEAR = 15, LASTSEC = secs.length - 1;   // a chegada começa 15 m antes do ponto final
  const label = () => { const y = scrollY + H * .5; let i = 0; secs.forEach((e, k) => { if (e.offsetTop <= y) i = k; }); if (i === here || drive) return; here = i; const n = (i + 1) % STOPS.length; gasA.textContent = txt(n ? 'go' : 'again'); gasB.textContent = n ? `${txt('until')} ${txt(STOPS[n][0])}` : txt('back'); };
  function go(i, direct) {                                             // direct: menu, atalhos e mapa; vai logo para perto do setor e só faz a chegada
    if (i === 0 && !still.matches && !blend) gone = true;
    if (drive) { drive = null; show(-1); document.body.classList.remove('corte'); }
    const y = i ? secs[i].offsetTop : 0; if (still.matches) { scrollTo({ top: y, behavior: 'instant' }); return; }
    let to = STOPS[i][1]; if (to <= u + .004) to += 1;
    const tour = i === 1 && u < STOPS[1][1] - .012 && !direct, dist = Math.min(to - u, direct ? .036 : tour ? 1 : .18), cut = to - u - dist > .002 || blend > 0;
    drive = { from: to - dist, to, t: 0, wait: cut ? .3 : 0, tour, direct, home: i === 0, d: tour ? Math.max(2.4, 15 * (to - u) / STOPS[1][1]) : direct ? 2.6 : T.MathUtils.clamp(dist * LEN / 30, 2.8, 7), y, moved: false };
    intro = 0; document.body.classList.add('dirigindo'); document.body.classList.toggle('corte', cut); gas.classList.add('on'); gasA.textContent = '0 km/h'; gasB.textContent = txt('skip');
  }
  // no trecho da largada até a Carreira, a legenda acompanha a placa que vem à frente
  const leg = document.getElementById('leg'); let shown = -1;
  function show(i) {
    if (i === shown) return; shown = i; leg.classList.toggle('on', i >= 0); boards.forEach((b, k) => b.m.color.setScalar(i < 0 ? .84 : k === i ? 1.08 : .4)); if (i < 0) return;
    const b = boards[i], n = b.j[0]; leg.innerHTML = `<div class="${still.matches ? '' : 'nova'}"><p class="pl${Array.isArray(n) ? ' tres' : ''}">${[n].flat().map(m => LOGOS[m] ? `<img src="${LOGOS[m]}" alt="${m}">` : `<span>${m}</span>`).join('')}</p><h2>${txt(b.j[4])}</h2><p class="an">${years(b.j)}</p><p class="e">${window.siteText('empresas.' + b.j[3])}</p><p class="q">${i ? txt('company') + ' ' : txt('here') + ', '}${b.n} ${txt('of')} ${boards.length}</p></div>`;
  }
  const cruise = (k, a = .1) => k < a ? k * k / (2 * a * (1 - a)) : k > 1 - a ? 1 - (1 - k) ** 2 / (2 * a * (1 - a)) : (k - a / 2) / (1 - a);
  function arrive() { const k = drive; drive = null; u = k.to % 1; scrollTo({ top: k.y, behavior: 'instant' }); document.body.classList.remove('dirigindo', 'corte'); show(-1); gas.classList.remove('on'); here = -1; label(); dirty = true; }
  gas.addEventListener('click', () => drive?.step !== undefined ? go(1) : drive ? arrive() : go((Math.max(0, here) + 1) % STOPS.length));
  // na reta das empresas, cada rolada (ou gesto, ou seta) leva a uma placa; para cima, volta uma
  const LAST = boards.length;
  function step(i) {
    if (!drive) { intro = 0; document.body.classList.add('dirigindo'); }
    drive = { step: i, at: i < 0 ? 0 : i === LAST ? STOPS[1][1] : boards[i].u - .024, to: STOPS[1][1], y: secs[1].offsetTop, t: 0 };
    dirty = true; document.body.classList.remove('corte'); gas.classList.remove('on'); gasA.textContent = txt('go'); gasB.textContent = `${txt('until')} ${txt('s1')}`; show(i < LAST ? i : -1);
    scrollTo({ top: i < 0 ? 0 : drive.y, behavior: 'instant' });
  }
  function leave() { drive = null; show(-1); document.body.classList.remove('dirigindo'); here = -1; label(); dirty = true; }
  // devolve o próximo passo, ou null quando a rolagem é a normal da página
  function next(dir) {
    if (drive) return drive.step !== undefined ? T.MathUtils.clamp(drive.step + dir, -1, LAST) : drive.tour ? Math.max(0, shown) : 'fim';
    const a = secs[1].offsetTop;
    if (dir > 0) return scrollY < a - 4 && scrollY + H >= a - 4 ? 0 : null;
    return scrollY > a - 90 && scrollY < a + 5 ? LAST - 1 : null;
  }
  const move = dir => { const n = next(dir); if (n === null) return false; n === 'fim' ? arrive() : step(n); return true; };
  let wT = 0, wD = 0, sT = -1e4, held = false;
  addEventListener('wheel', e => {
    if (e.ctrlKey || !e.deltaY) return; const now = e.timeStamp, d = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), gap = now - wT, was = wD; wT = now; wD = d;
    const fresh = gap > 140 || (now - sT > 850 && d >= 40 && d >= was);            // a inércia do trackpad só diminui; não conta como nova rolada
    if (held && !fresh) { e.preventDefault(); return; }
    held = false; if (now - sT < 420) { held = true; e.preventDefault(); return; }
    if (move(Math.sign(e.deltaY))) { sT = now; held = true; e.preventDefault(); }
  }, { passive: false });
  let ty = null, tx = 0, mine = false;
  addEventListener('touchstart', e => { ty = e.touches.length === 1 ? e.touches[0].clientY : null; tx = e.touches[0].clientX; mine = false; }, { passive: true });
  addEventListener('touchmove', e => {
    if (mine) { if (e.cancelable) e.preventDefault(); return; } if (ty === null) return;
    const d = ty - e.touches[0].clientY; if (Math.abs(d) < 6 || Math.abs(d) < Math.abs(tx - e.touches[0].clientX)) { if (drive && e.cancelable) e.preventDefault(); return; }
    ty = null; if (e.cancelable && move(Math.sign(d))) { mine = true; e.preventDefault(); }
  }, { passive: false });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && drive) return arrive();
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key]; if (!dir || e.altKey || e.metaKey || e.ctrlKey || (e.key === ' ' && e.target.closest?.('a,button'))) return;
    if (e.repeat && e.timeStamp - sT < 700) { if (drive) e.preventDefault(); return; } if (move(dir)) { sT = e.timeStamp; e.preventDefault(); }
  });
  addEventListener('scroll', () => { if (drive?.step !== undefined && Math.abs(scrollY - (drive.step < 0 ? 0 : drive.y)) > 6) leave(); }, { passive: true });   // barra de rolagem, Home, End
  document.getElementById('site').addEventListener('focusin', () => { if (drive?.step !== undefined) arrive(); });
  addEventListener('scroll', label, { passive: true });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'), i = a ? secs.findIndex(s => '#' + s.id === a.getAttribute('href')) : -1; if (i < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); go(i, true); history.replaceState(null, '', i ? '#' + secs[i].id : location.pathname + location.search); secs[i].tabIndex = -1; secs[i].focus({ preventScroll: true });
  });
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });

  
  function tick(now) {
    requestAnimationFrame(tick); const raw = (now - last) / 1000 || .016, dt = Math.min(.05, raw); last = now;
    if (drive?.step !== undefined) {
      const from = u, was = v, end = drive.step < 0 || drive.step === LAST, w = 3.6; drive.t += dt;
      if (still.matches) { u = drive.at; v = 0; } else { v += (w * w * (drive.at - u) * LEN - 2 * w * v) * dt; u += v * dt / LEN; }
      pan += ((end ? 0 : 1) - pan) * (still.matches ? 1 : go1(dt, 2.6)); brake += (T.MathUtils.clamp((Math.abs(was) - Math.abs(v)) / dt / 60, -1, 1) - brake) * go1(dt, 8);
      const rest = Math.abs(drive.at - u) < 2e-5 && Math.abs(v) < .05 && Math.abs(pan - 1) < .01; if (!rest || dirty) { dirty = false; draw(dt); }
      if (end && Math.abs(drive.at - u) < .003) leave(); return;
    }
    if (drive) {
      drive.t += dt; if (!drive.moved && drive.t > .3) { drive.moved = true; scrollTo({ top: drive.y, behavior: 'instant' }); }
      if (drive.t < drive.wait) return;
      if (drive.wait && !drive.cut) { drive.cut = true; u = drive.from; if (blend) { blend = ft = 0; fin = null; if (drive.home) gone = true; } v = drive.direct ? 32 : 0; document.body.classList.remove('corte'); }
      const k = Math.min(1, (drive.t - drive.wait) / drive.d), was = v, from = u; u = drive.from + (drive.to - drive.from) * (drive.direct ? 1 - (1 - k) ** 2 : cruise(k, drive.tour ? .1 : .3));
      if (drive.tour && drive.t > .35) show(k > .985 ? -1 : boards.findIndex(b => b.u > u + .008)); pan += ((drive.tour && k < .9 ? 1 : 0) - pan) * go1(dt, 1.5);
      v += ((u - from) * LEN / dt - v) * go1(dt, 9); brake += (T.MathUtils.clamp((was - v) / dt / 60, -1, 1) - brake) * go1(dt, 8); gasA.textContent = Math.round(312 * (1 - Math.exp(-v / 45))) + ' km/h';
      if (!still.matches && !drive.tour && drive.y === secs[LASTSEC].offsetTop && (drive.to - u) * LEN < NEAR && drive.t - drive.wait > .4) { draw(dt); mark(); arrive(); ft = 0; blend = 1; dirty = true; return; }   // emenda na chegada sem frear antes
      draw(dt); if (k === 1) arrive(); return;
    }
    if (covers.some(c => scrollY >= c[0] && scrollY <= c[1])) { u = target(); v = 0; return; }      // painel cobre a pista: nada a desenhar
    const g = target(), d = g - u, was = v, sway = Math.abs(px - mx) + Math.abs(py - my) > .004 && !still.matches;
    if (scrollY > 40) intro = Math.max(0, intro - dt * 3); else if (intro > 0) intro = Math.max(0, intro - dt / 3.2);
    // na chegada, a comemoração começa sozinha e volta ao início se a pessoa sair dali
    const end = g > PARK - .002, there = end && Math.abs(d) * LEN < NEAR;
    if (there && !blend && !still.matches) { mark(); u = g; blend = 1; }
    if (there || (end && ft > 0)) { if (still.matches) { blend = 1; if (ft !== SCENE + 3.5) { ft = SCENE + 3.5; dirty = true; } } else { blend = Math.min(1, blend + dt * 3); if (ft < PARTY + 3) { ft += dt; dirty = true; } } }
    else if (blend > 0) { blend = still.matches ? 0 : Math.max(0, blend - dt * 1.6); if (!blend) { ft = 0; fin = null; } dirty = true; }
    if (Math.abs(d) < 1e-5 && Math.abs(v) < .2 && !dirty && !sway && !(intro > 0) && brake < .02) { slow = seen = 0; return; }
    if (Math.abs(d) > .12 && !still.matches) { u = g - Math.sign(d) * .04; v = 0; }      // salto longo (tecla End, barra de rolagem): corta o caminho
    const from = u; u = still.matches || Math.abs(d) < 1e-6 ? g : u + T.MathUtils.clamp((g - u) * (1 - Math.exp(-dt * 5)), -80 * dt / LEN, (end ? Math.min(80, 17 + Math.max(0, d * LEN - NEAR) * .9) : 80) * dt / LEN);   // rolagem brusca não vira disparada
    v += ((u - from) * LEN / dt - v) * (1 - Math.exp(-dt * 9)); if (still.matches) v = 0;
    brake += (T.MathUtils.clamp((Math.abs(was) - Math.abs(v)) / dt / 60, -1, 1) - brake) * (1 - Math.exp(-dt * 8));
    mx += (px - mx) * (1 - Math.exp(-dt * 4)); my += (py - my) * (1 - Math.exp(-dt * 4));
    roll += (T.MathUtils.clamp(-d * .6, -.03, .03) * Math.sign(bend[Math.floor(mod(u) * N)] || 1) - roll) * .1; dirty = false; draw(dt);
    if (raw < .25 && ++seen > 8) { slow = slow * .94 + raw * .06; if (seen > 50 && slow > .024 && quality > .5) { quality *= .8; seen = 0; slow = 0; size(); } }   // aparelho lento: menos pixels, mesmo movimento
  }
  addEventListener('resize', size); size();
  if (self.ResizeObserver) new ResizeObserver(size).observe(document.getElementById('site'));
  label();
  const paintSigns = () => { signs.forEach(f => f()); dirty = true; }; paintSigns(); document.fonts?.load(`750 40px Saira`).then(paintSigns, () => {}); document.fonts?.ready.then(() => { paintSigns(); size(); });
  document.addEventListener('idioma', () => { nameMap(); paintSigns(); const s = shown; show(-1); show(s); here = -1; label(); if (drive?.step !== undefined) gasB.textContent = `${txt('until')} ${txt('s1')}`; });
  requestAnimationFrame(tick); requestAnimationFrame(() => canvas.classList.add('ok'));
}
