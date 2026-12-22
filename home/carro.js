// GT de corrida modelado por superfícies: seções transversais interpoladas ao longo do comprimento.
// Eixo do modelo: +z = frente, y = altura, x = lateral, em metros. O grupo devolvido aponta para -z.
import * as T from './three.js';

const curve = keys => z => {                       // interpolação cúbica monotônica (sem ondulações)
  const n = keys.length; if (z <= keys[0][0]) return keys[0][1]; if (z >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0; while (z > keys[i + 1][0]) i++;
  const sl = k => (keys[k + 1][1] - keys[k][1]) / (keys[k + 1][0] - keys[k][0]);
  const tg = k => { if (k === 0) return sl(0); if (k === n - 1) return sl(n - 2); const a = sl(k - 1), b = sl(k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const h = keys[i + 1][0] - keys[i][0], t = (z - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * tg(i) + (3 * t2 - 2 * t3) * keys[i + 1][1] + (t3 - t2) * h * tg(i + 1);
};
const gau = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
const FW = 1.27, RW = -1.24, WR = .345, ARCH = .405;

const deck = curve([[-2.2, .9], [-1.9, .945], [-1.4, .93], [-.7, .86], [.7, .84], [1.2, .775], [1.7, .68], [2.05, .575], [2.25, .47]]);
const shoulder = curve([[-2.2, .72], [-1.3, .74], [-.3, .66], [.5, .64], [1.3, .66], [1.9, .53], [2.25, .4]]);
const sill = curve([[-2.2, .33], [-1.7, .2], [1.8, .15], [2.25, .17]]);
const half = curve([[-2.2, .9], [-1.9, .965], [-1.3, 1.0], [-.85, .975], [-.35, .905], [.35, .895], [.8, .94], [1.25, .98], [1.65, .955], [1.95, .87], [2.13, .75], [2.25, .56]]);
const roof = curve([[-2.0, .9], [-1.55, 1.0], [-1.05, 1.12], [-.55, 1.215], [-.12, 1.25], [.2, 1.225], [.5, 1.1], [.8, .945], [1.02, .82]]);
const cabin = curve([[-2.0, .5], [-1.4, .63], [-.7, .755], [0, .8], [.5, .79], [1.02, .72]]);

function bodyPoint(z, a, k = 1) {                  // a: 0 = centro do topo, 1 = linha de cintura, 2 = centro de baixo
  const w = half(z), ys = shoulder(z); let x, y;
  if (a <= 1) {
    const t = a * Math.PI / 2, e = 2 / 3.1; x = w * Math.sin(t) ** e; y = ys + (deck(z) - ys) * Math.max(0, Math.cos(t)) ** e;
    const r = x / w; y += (.105 * gau(z, FW + .02, .52) + .085 * gau(z, RW, .55)) * gau(r, .8, .2) - .022 * gau(z, 1.3, .6) * gau(r, .25, .3);
  } else {
    const t = (a - 1) * Math.PI / 2, e = 2 / 7; x = w * Math.max(0, Math.cos(t)) ** e; y = ys - (ys - sill(z)) * Math.sin(t) ** e;
    const d = (ys - y) / (ys - sill(z)); x *= 1 - .045 * d - .035 * Math.sin(d * Math.PI) * gau(z, 0, .75);   // lateral cavada entre as rodas
  }
  const cy = z < 0 ? .62 : .33; return [x * k, cy + (y - cy) * k];
}
function loft(rows, cols, fn) {                    // fn(i, j) -> [x, y, z, u, v]
  const p = [], uv = [], ix = [], n = cols.length;
  rows.forEach((r, i) => cols.forEach((c, j) => { const q = fn(r, c); p.push(q[0], q[1], q[2]); uv.push(q[3], q[4]); if (i < rows.length - 1 && j < n - 1) { const a = i * n + j; ix.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); } }));
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

export function painted(o, head, body) {                  // tinta com desenho feito no próprio shader, nítido de perto
  const m = new T.MeshPhysicalMaterial({ roughness: .3, metalness: .15, clearcoat: 1, clearcoatRoughness: .06, ...o });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;varying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vQ=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vO;varying vec2 vQ;float rgh,mtl;vec3 emi;
      float st(float e,float x){float w=fwidth(x)*.9+1e-5;return smoothstep(e-w,e+w,x);}
      float bx(vec2 p,vec2 c,vec2 h,float r){vec2 q=abs(p-c)-h+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;return 1.-st(0.,d);}
      float ln(float v,float w){return 1.-st(w,abs(v));}
      ${head || ''}`)
      .replace('#include <color_fragment>', `rgh=roughness;mtl=metalness;emi=vec3(0.);vec3 C=diffuseColor.rgb;float ax=abs(vO.x);${body}diffuseColor.rgb=C;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rgh;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=mtl;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=emi;');
  };
  m.customProgramCacheKey = () => body; return m;
}
const STRIPE = `float sp=st(.075,ax)*(1.-st(.27,ax));C=mix(C,vec3(.86,.84,.8),sp);`;

// porta do lado de quem pilota (+x): o recorte vale para a carroceria e para a cabine
const DOOR = 'if(ax<.76&&vQ.y<.98&&vO.z>-1.&&vO.z<.45)discard;if((step(.76,vO.x)*step(.285,vO.y)*step(vO.z,.63-(vO.y-.6)*.12)*step(-.42-(vO.y-.6)*.25,vO.z)>.5)==CUT)discard;', DOORC = 'if((step(.0,vO.x)*step(.56,vQ.y)*step(vQ.x+(vQ.y-.74)*.9,.545-max(0.,.70-vQ.y)*1.1)*step(-.38-(vQ.y-.7)*.5,vQ.x)>.5)==CUT)discard;';
const GLASS = 'if(bx(vec2(vQ.x+(vQ.y-.74)*.9,vQ.y),vec2(-.17,.725),vec2(.69-max(0.,.70-vQ.y)*1.1,.125),.05)>.5)discard;';
const HX = .9, HZ = .62;                                   // dobradiça

// door: carro com porta que abre (userData.door(0..1)) e interior; sem ele, a carroceria é inteiriça
export function makeCar(color = 0xff5a08, door = false) {
  const out = new T.Group(), car = new T.Group(); car.rotation.y = Math.PI; out.add(car);
  const black = new T.MeshStandardMaterial({ color: 0x0b0c0f, roughness: .45 }), carbon = new T.MeshPhysicalMaterial({ color: 0x14161a, roughness: .35, clearcoat: .7 }), metal = new T.MeshStandardMaterial({ color: 0xb9bec7, metalness: .9, roughness: .28 }), dark = new T.MeshStandardMaterial({ color: 0x050506, roughness: 1, side: T.DoubleSide });
  const add = (g, m, x = 0, y = 0, z = 0, to = car) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o; };
  const B = (w, h, d) => new T.BoxGeometry(w, h, d);

  // ---- carroceria: tampas da traseira e da frente seguem na mesma malha, com quina arredondada
  const rows = [];
  for (const k of span(0, .9, 14)) rows.push([-2.2, k, -.075 * (1 - k * k * .8)]);
  for (const t of span(0, 1, 7).slice(1)) rows.push([-2.2, .9 + .1 * Math.sin(t * Math.PI / 2) , -.028 * Math.cos(t * Math.PI / 2)]);
  for (const z of span(-2.2, 2.25, 170).slice(1)) rows.push([z, 1, 0]);
  for (const t of span(1, 0, 16).slice(1)) rows.push([2.25, t, .085 * Math.sqrt(1 - t * t)]);
  const cols = [...span(-2, 2, 176)];
  const body = loft(rows, cols, ([z, k, dz], a) => { const [x, y] = bodyPoint(z, Math.abs(a), k); return [x * Math.sign(a || 1), y, z + dz, z, Math.abs(a)]; });
  const [hx, hy] = bodyPoint(1.72, .8);
  const swing = new T.Group(), leaf = new T.Group(), inside = new T.Group(); swing.position.set(HX, 0, HZ); leaf.position.set(-HX, 0, -HZ); swing.add(leaf); inside.visible = false; car.add(swing, inside);
  const two = (g, paint, cut) => {
    if (!door) return add(g, painted({ color }, '', paint));
    add(g, painted({ color }, '', cut.replace('CUT', 'true') + paint)); add(g, painted({ color }, '', cut.replace('CUT', 'false') + paint), 0, 0, 0, leaf);
    const back = c => painted({ color: 0x1c2028, side: T.BackSide, clearcoat: 0, roughness: .8, emissive: 0x07080a }, '', cut.replace('CUT', c) + (c === 'false' && cut === DOORC ? GLASS : ''));
    add(g, back('true'), 0, 0, 0, inside); const lin = add(g, back('false'), 0, 0, 0, leaf); lin.userData.lining = 1;
  };
  two(body, `
    if(ax>.5){float d=min(length(vO.zy-vec2(${FW},${WR})),length(vO.zy-vec2(${RW.toFixed(3)},${WR})));if(d<${ARCH})discard;C=mix(vec3(.012),C,st(${ARCH + .014},d));}
    float topo=1.-st(.98,vQ.y);
    ${STRIPE.replace('sp);', 'sp*topo*step(-2.12,vO.z));')}
    float K=0.;
    // frente: tomada central, laterais, saídas do capô
    float fr=step(1.95,vO.z);
    K=max(K,fr*bx(vec2(ax,vO.y),vec2(0.,.27),vec2(.47,.075),.05));
    K=max(K,fr*bx(vec2(ax,vO.y),vec2(.68,.29),vec2(.13,.07),.04));
    K=max(K,topo*bx(vec2(ax,vO.z+ax*.35),vec2(.42,1.62),vec2(.14,.075),.05));
    for(int i=0;i<4;i++)K=max(K,topo*bx(vec2(ax,vO.z),vec2(.79,1.13+float(i)*.075),vec2(.1,.017),.015));
    // lateral: entrada de ar antes da roda traseira, soleira
    float la=step(.62,ax)*step(vO.z,.9)*step(-1.0,vO.z);
    K=max(K,la*bx(vec2(vO.z+(vO.y-.55)*.35,vO.y),vec2(-.62,.55),vec2(.09,.13),.06));
    K=max(K,step(vQ.y*0.+vO.y,.235)*step(-1.7,vO.z)*step(vO.z,1.75));
    // linhas de chapa
    float g=la*max(ln(vO.z-.63+(vO.y-.6)*.12,.0045),ln(vO.z+.42+(vO.y-.6)*.25,.0045))*step(.25,vO.y);
    g=max(g,la*ln(vO.y-.285,.004)*step(-.45,vO.z)*step(vO.z,.65));
    g=max(g,topo*step(ax,.6)*ln(vO.z-1.98,.004));g=max(g,topo*step(.95,vO.z)*step(vO.z,1.98)*ln(ax-.6,.004));
    g=max(g,step(vO.z,-1.6)*step(-2.1,vO.z)*ln(ax-.62,.004)*topo);
    float mac=la*bx(vO.zy,vec2(-.27,.66),vec2(.085,.014),.012);
    // traseira
    float tr=step(vO.z,-2.05);
    K=max(K,tr*bx(vec2(ax,vO.y),vec2(0.,.775),vec2(.85,.055),.05));
    K=max(K,tr*bx(vec2(ax,vO.y),vec2(0.,.6),vec2(.5,.065),.03));
    K=max(K,tr*bx(vec2(ax-(vO.y-.55)*.18,vO.y),vec2(.72,.55),vec2(.055,.12),.04));
    K=max(K,tr*(1.-st(.45,vO.y)));
    C=mix(C,vec3(.012,.013,.016),max(K,max(g,mac)));rgh=mix(rgh,.5,K);
    float mesh=step(.5,fract(vO.x*42.+floor(vO.y*42.)*.5))*step(.35,fract(vO.y*42.));
    C+=K*mesh*.022*max(fr,tr);
    float bar=tr*bx(vec2(ax,vO.y),vec2(0.,.785),vec2(.82,.011),.01);
    float cant=tr*max(bx(vec2(ax,vO.y),vec2(.71,.785),vec2(.115,.034),.03)-bx(vec2(ax,vO.y),vec2(.7,.785),vec2(.095,.017),.015),0.);
    emi+=vec3(1.,.012,.006)*(max(bar,cant)*1.9);
    // faróis
    // desenhados na vista de frente, na quina do para-lama, subindo para fora
    vec2 hp=vec2(ax-.69,vO.y-.592);hp=vec2(hp.x*.927+hp.y*.375,-hp.x*.375+hp.y*.927);float on=step(1.45,vO.z),lh=.047+.05*hp.x;
    float hl=on*bx(hp,vec2(0.),vec2(.165,lh),.034);C=mix(C,vec3(.012,.014,.018),hl);rgh=mix(rgh,.04,hl);
    float dr=on*max(bx(hp,vec2(0.,-lh+.013),vec2(.145,.0055),.005),bx(hp-vec2(0.,hp.x*.2),vec2(.145,0.),vec2(.0055,.034),.005));
    float lp=on*max(1.-st(.0215,length(hp-vec2(-.06,.008))),1.-st(.0245,length(hp-vec2(.045,.011))));
    float ri=on*max(ln(length(hp-vec2(-.06,.008))-.029,.0025),ln(length(hp-vec2(.045,.011))-.033,.0025));C=mix(C,vec3(.22),ri);
    emi+=vec3(1.,.95,.86)*(dr*2.4+lp*1.7);`, DOOR);

  // ---- cabine
  const zs = span(-2.0, 1.02, 110), cc = span(-1, 1, 90);
  const wrap = z => .3 * Math.max(0, (z + .1) / 1.12) ** 1.5;
  two(loft(zs, cc, (z, a) => { const q = Math.abs(a), t = q * Math.PI / 2, e = 2 / 2.75, b = deck(z) - .07, x = cabin(z) * Math.sin(t) ** e; return [x * Math.sign(a || 1), b + Math.max(.0, roof(z) - b) * Math.max(0, Math.cos(t)) ** e, z - wrap(z) * (x / .8) ** 2, z, q]; }), `
    float z=vQ.x,q=vQ.y;${STRIPE}
    float pb=bx(vec2(q,z),vec2(0.,.63),vec2(.505-max(0.,.45-z)*.12,.375),.06);
    float jl=bx(vec2(z+(q-.74)*.9,q),vec2(-.17,.725),vec2(.69-max(0.,.70-q)*1.1,.125),.05);
    float vig=bx(vec2(q,z),vec2(0.,-1.12),vec2(.43+(z+1.12)*.16,.46),.07);
    float gl=max(max(pb,jl*(1.-ln(z+.38+(q-.7)*.5,.018))),vig);
    float bo=max(max(bx(vec2(q,z),vec2(0.,.63),vec2(.53-max(0.,.45-z)*.12,.40),.07),bx(vec2(z+(q-.74)*.9,q),vec2(-.17,.725),vec2(.715-max(0.,.70-q)*1.1,.143),.06)),bx(vec2(q,z),vec2(0.,-1.12),vec2(.455+(z+1.12)*.16,.487),.08));
    C=mix(C,vec3(.01),bo);rgh=mix(rgh,.4,bo);C=mix(C,vec3(.012,.016,.022),gl);rgh=mix(rgh,.03,gl);mtl=mix(mtl,.55,gl);
    float lv=vig*step(z,-1.02)*step(.42,fract(z*13.));C=mix(C,vec3(.03,.032,.037),lv);rgh=mix(rgh,.45,lv);mtl=mix(mtl,.1,lv);
    `, DOORC);

  // ---- rodas
  const tyreP = [[.2, -.15], [.27, -.153], [.32, -.147], [.341, -.12], [WR, -.08], [WR, .08], [.341, .12], [.32, .147], [.27, .153], [.243, .15], [.243, .1]].map(p => new T.Vector2(...p));
  const tyre = new T.LatheGeometry(tyreP, 56).rotateZ(-Math.PI / 2), tyreM = new T.MeshStandardMaterial({ color: 0x101114, roughness: .9, side: T.DoubleSide });
  const rimR = new T.LatheGeometry([[.243, .148], [.232, .15], [.226, .13], [.218, -.12]].map(p => new T.Vector2(...p)), 56).rotateZ(-Math.PI / 2);
  const sh = new T.Shape(); sh.moveTo(-.026, .035); sh.lineTo(-.062, .228); sh.lineTo(-.036, .232); sh.lineTo(0, .1); sh.lineTo(.036, .232); sh.lineTo(.062, .228); sh.lineTo(.026, .035);
  const spoke = new T.ExtrudeGeometry(sh, { depth: .022, bevelEnabled: true, bevelSize: .004, bevelThickness: .005, bevelSegments: 2 });
  const rimM = new T.MeshStandardMaterial({ color: 0x9aa0aa, metalness: .85, roughness: .32, side: T.DoubleSide }), disc = new T.MeshStandardMaterial({ color: 0x6b6f77, metalness: .8, roughness: .4 }), cal = new T.MeshStandardMaterial({ color: 0xe9e4da, roughness: .4 });
  const wheels = [], steer = [];
  for (const z of [FW, RW]) for (const sd of [-1, 1]) {
    const hub = new T.Group(), spin = new T.Group(); hub.position.set(sd * (half(z) - .165), WR, z); if (sd < 0) hub.rotation.y = Math.PI; car.add(hub); hub.add(spin);
    add(tyre, tyreM, 0, 0, 0, spin); add(rimR, rimM, 0, 0, 0, spin);
    for (let i = 0; i < 6; i++) { const o = add(spoke, rimM, .09, 0, 0, spin); o.rotation.set(i / 6 * Math.PI * 2, 0, 0); o.rotateY(Math.PI / 2); o.scale.z = 1; }
    add(new T.CylinderGeometry(.036, .042, .06, 20).rotateZ(Math.PI / 2), metal, .115, 0, 0, spin); add(new T.CylinderGeometry(.185, .185, .03, 40).rotateZ(Math.PI / 2), disc, .03, 0, 0, spin);
    add(B(.07, .19, .08), cal, .045, .02, sd * (z > 0 ? -.15 : .15), hub);
    add(new T.CylinderGeometry(ARCH + .012, ARCH + .012, .36, 40, 1, true, -.25, Math.PI + .5).rotateZ(Math.PI / 2), dark, -.075, 0, 0, hub); add(new T.CircleGeometry(ARCH + .012, 32, -.2, Math.PI + .4).rotateY(Math.PI / 2), dark, -.17, 0, 0, hub);
    wheels.push(spin); spin.userData.dir = sd; if (z > 0) steer.push(hub);
  }

  // ---- aerodinâmica
  const foil = (c, th) => { const s = new T.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.02, th * 1.3, c * .45, th * 1.3 + .02, c, .055); s.lineTo(c, .049); s.bezierCurveTo(c * .5, -.012, c * .2, -th * .6, 0, 0); return s; };
  const wing = new T.ExtrudeGeometry(foil(.36, .032), { depth: 1.78, bevelEnabled: false, curveSegments: 18 }).rotateY(Math.PI / 2); wing.translate(-.89, 0, 0);  // corda ao longo de -z
  add(wing, carbon, 0, 1.235, -1.83);
  const ep = new T.Shape(); ep.moveTo(.06, -.02); ep.lineTo(.03, .09); ep.quadraticCurveTo(-.2, .12, -.4, .115); ep.lineTo(-.42, -.09); ep.lineTo(-.24, -.13); ep.quadraticCurveTo(-.05, -.12, .06, -.02);
  const epg = new T.ExtrudeGeometry(ep, { depth: .012, bevelEnabled: false, curveSegments: 12 }).rotateY(-Math.PI / 2), pt = new T.MeshPhysicalMaterial({ color, roughness: .3, clearcoat: 1, clearcoatRoughness: .08 });
  for (const s of [-1, 1]) add(epg, pt, s * .895 + .006, 1.25, -1.83);
  const neck = new T.Shape(); neck.moveTo(0, 0); neck.lineTo(.13, 0); neck.bezierCurveTo(.2, .22, .15, .36, -.02, .4); neck.lineTo(-.1, .385); neck.lineTo(-.1, .345); neck.bezierCurveTo(.06, .33, .07, .2, 0, 0);
  const nk = new T.ExtrudeGeometry(neck, { depth: .018, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, curveSegments: 16 }).rotateY(-Math.PI / 2); for (const s of [-1, 1]) add(nk, carbon, s * .4 + .009, .915, -1.88);
  const duck = new T.ExtrudeGeometry(foil(.17, .02), { depth: 1.42, bevelEnabled: false, curveSegments: 10 }).rotateY(Math.PI / 2); duck.translate(-.71, 0, 0); add(duck, pt, 0, .925, -2.02);

  add(B(1.5, .02, .55), carbon, 0, .275, -2.02).rotation.x = .2;                                   // difusor
  for (const x of [-.6, -.36, -.12, .12, .36, .6]) add(B(.014, .13, .42), carbon, x, .265, -2.06).rotation.x = .2;
  for (const s of [-1, 1]) { add(new T.TorusGeometry(.052, .01, 12, 32), metal, s * .075, .455, -2.285); add(new T.CylinderGeometry(.05, .05, .1, 28, 1, true).rotateX(Math.PI / 2), dark, s * .075, .455, -2.24); add(new T.CircleGeometry(.05, 24).rotateY(Math.PI), dark, s * .075, .455, -2.24); }
  const lip = new T.Shape(); lip.moveTo(-.97, 0); lip.quadraticCurveTo(-.95, .56, -.45, .68); lip.lineTo(.45, .68); lip.quadraticCurveTo(.95, .56, .97, 0); add(new T.ExtrudeGeometry(lip, { depth: .02, bevelEnabled: false, curveSegments: 20 }).rotateX(Math.PI / 2), carbon, 0, .165, 1.66);  // splitter
  for (const s of [-1, 1]) {
    add(B(.07, .02, 1.65), carbon, s * .905, .17, .01);
    const at = s > 0 ? leaf : car, st = add(B(.26, .02, .035), carbon, s * .85, .925, .5, at); st.rotation.z = s * .22;
    const mr = add(new T.SphereGeometry(1, 24, 16), pt, s * .975, .975, .5, at); mr.scale.set(.095, .062, .075); const mg = add(new T.CircleGeometry(1, 24).rotateY(Math.PI), black, s * .975, .975, .427, at); mg.scale.set(.08, .05, 1);
    const cn = add(B(.17, .012, .16), carbon, s * .87, .36, 1.98); cn.rotation.set(-.25, s * .5, 0);
  }
  const rain = add(new T.BoxGeometry(.11, .045, .02), new T.MeshBasicMaterial({ color: new T.Color(3.4, .12, .06), toneMapped: false }), 0, .385, -2.262);
  if (door) interior();
  out.userData = { wheels, steer, rain, door(k) { if (!door) return; inside.visible = k > .002; swing.rotation.y = -1.12 * k; swing.rotation.z = .07 * k; leaf.children.forEach(o => { if (o.userData.lining) o.visible = k > .002; }); } };
  out.userData.door(0); return out;

  function interior() {
    // espessura da porta e do vão: uma faixa que acompanha o recorte
    const solve = (z, y) => { let a = 1, b = 2; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; bodyPoint(z, m)[1] > y ? a = m : b = m; } return a; };
    const seam = (f, a0, a1) => span(a0, a1, 22).map(a => { let z = f(.6); for (let i = 0; i < 4; i++) z = f(bodyPoint(z, a)[1]); const [x, y] = bodyPoint(z, a); return [x, y, z]; });
    const fr = y => .63 - (y - .6) * .12, bk = y => -.42 - (y - .6) * .25, bf = solve(fr(.285), .285), bb = solve(bk(.285), .285), A = seam(fr, bf, .56), D = seam(bk, .56, bb), za = A.at(-1)[2], zd = D[0][2];
    const top = span(za, zd, 14).slice(1, -1).map(z => { const [x, y] = bodyPoint(z, .56); return [x, y, z]; }), low = span(D.at(-1)[2], A[0][2], 14).slice(1).map(z => { const [x, y] = bodyPoint(z, solve(z, .285)); return [x, y, z]; });
    const loop = [...A, ...top, ...D, ...low], strip = d => loft(loop, [0, 1], (p, k) => [p[0] - k * d, p[1] - k * .004, p[2], 0, 0]);
    const rim = new T.MeshStandardMaterial({ color: 0x1b1e25, roughness: .5, side: T.DoubleSide }), grey = new T.MeshStandardMaterial({ color: 0x343a46, roughness: .75, emissive: 0x0d0f14 }), seatM = new T.MeshStandardMaterial({ color: 0x3b414d, roughness: .85, emissive: 0x101216 }), belt = new T.MeshStandardMaterial({ color: 0xff7a1a, roughness: .7, emissive: 0x4a1a00 }), tube = new T.MeshStandardMaterial({ color: 0xaab0ba, metalness: .5, roughness: .4, emissive: 0x15171b });
    const edge = add(strip(.07), rim, 0, 0, 0, leaf); edge.userData.lining = 1; add(strip(.09), rim, 0, 0, 0, inside);
    // forro da porta: painel, puxador e apoio
    const pan = new T.Shape(); [[-.39, .31], [.6, .31], [.58, .78], [-.43, .8]].forEach(([z, y], i) => pan[i ? 'lineTo' : 'moveTo'](z, y));
    const pg = new T.ExtrudeGeometry(pan, { depth: .012, bevelEnabled: false }).rotateY(-Math.PI / 2);
    for (const [g, m, x, y, z] of [[pg, grey, .815, 0, 0], [B(.05, .035, .34), tube, .785, .6, .02], [B(.012, .05, .16), belt, .795, .7, -.24]]) add(g, m, x, y, z, leaf).userData.lining = 1;
    const I = (g, m, x, y, z, rx = 0, rz = 0) => { const o = add(g, m, x, y, z, inside); o.rotation.set(rx, 0, rz); return o; };
    I(B(1.62, .03, 1.62), rim, 0, .265, .16); I(B(.09, .07, 1.0), carbon, .81, .262, .1);                                // assoalho e soleira
    I(B(1.5, .17, .24), grey, 0, .73, .72, .25); I(B(.3, .12, .05), rim, .36, .84, .6, .3);                               // painel
    const wheel = new T.Group(); wheel.position.set(.36, .7, .44); wheel.rotation.x = .38; inside.add(wheel); add(new T.TorusGeometry(.14, .016, 10, 32), seatM, 0, 0, 0, wheel); add(B(.25, .045, .02), grey, 0, 0, 0, wheel); add(B(.03, .025, .024), belt, 0, .14, 0, wheel);
    add(new T.CylinderGeometry(.02, .02, .3, 10).rotateX(Math.PI / 2), tube, 0, 0, .16, wheel);
    // banco concha com cintos
    I(B(.42, .06, .5), seatM, .36, .3, -.12, -.1); for (const s of [-1, 1]) { I(B(.05, .16, .46), seatM, .36 + s * .22, .35, -.14, -.1); I(B(.05, .62, .16), seatM, .36 + s * .22, .66, -.44, -.42); I(B(.04, .2, .16), seatM, .36 + s * .17, 1.0, -.56, -.42); I(B(.045, .5, .012), belt, .36 + s * .075, .68, -.415, -.42); }
    I(B(.42, .8, .05), seatM, .36, .7, -.48, -.42);
    // gaiola
    const pipe = (...p) => I(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => new T.Vector3(...q)), false, 'centripetal'), 20, .019, 8), tube, 0, 0, 0);
    pipe([.7, .3, -.62], [.64, .98, -.6], [.36, 1.12, -.6], [-.36, 1.12, -.6], [-.64, .98, -.6], [-.7, .3, -.62]); pipe([-.7, .35, -.6], [0, .7, -.62], [.62, 1.0, -.6]); pipe([-.62, 1.0, -.58], [-.6, 1.05, .1], [-.7, .8, .62], [-.72, .3, .7]);
  }
}
