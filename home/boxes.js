// parada nos boxes: o mesmo carro com a carroceria suspensa, cada parte ligada a um grupo de tecnologias
import * as T from './three.js';
import { makeCar } from './carro.js';

const canvas = document.getElementById('cb'), items = [...document.querySelectorAll('#pecas button')], tags = document.getElementById('tags');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let R; try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { document.getElementById('boxes').classList.add('sem3d'); }
if (R) open();

function open() {
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 80); sc.fog = new T.Fog(0x14171d, 11, 24);
  const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .5, ...o }), lit = (c, k) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), toneMapped: false });
  const put = (g, m, x, y, z, to) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
  const B = (w, h, d) => new T.BoxGeometry(w, h, d), Cy = (r, l, n = 28, r2 = r) => new T.CylinderGeometry(r, r2, l, n);
  function RB(w, h, d, r = .04) { const s = new T.Shape(), x = w / 2 - r, y = h / 2 - r; s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI); s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2); const b = Math.min(.018, r / 2), g = new T.ExtrudeGeometry(s, { depth: d - b * 2, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -d / 2 + b); return g; }
  const tube = (pts, r, m, to, n = 40) => { const o = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 10), m); o.castShadow = true; to.add(o); return o; };

  // ---- luz e box
  sc.add(new T.HemisphereLight(0xc4d0ee, 0x2a2320, 1)); const key = new T.DirectionalLight(0xfff2e2, 2.6); key.position.set(4, 8, 5); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); key.shadow.bias = -.0005; key.shadow.normalBias = .02; sc.add(key);
  const back = new T.PointLight(0xff7a2a, 26, 9, 1.8); back.position.set(-3, 2.4, -3.4); sc.add(back);
  const env = new T.Scene(); env.background = new T.Color(0x1c212b); for (const [x, y, z, w, k] of [[0, 6, 0, 1.6, 6], [-5, 5, 2, 1, 4], [5, 5, -2, 1, 4], [0, 2, 9, 5, 1.6]]) { const o = new T.Mesh(B(w, .2, 8), lit(0xffffff, k)); o.position.set(x, y, z); env.add(o); } sc.environment = new T.PMREMGenerator(R).fromScene(env, .03).texture; sc.environmentIntensity = .75;
  put(new T.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), std(0x20242c, { roughness: .42, metalness: .1 }), 0, 0, 0, sc);
  for (const x of [-1.75, 1.75]) put(B(.09, .004, 6.4), std(0xf3efe9), x, .003, 0, sc); put(B(3.59, .004, .09), std(0xff7a1a), 0, .003, 3.2, sc);
  put(B(24, 5, .2), std(0x1b1f27, { roughness: .8 }), 0, 2.5, -5.6, sc); put(B(24, .3, .06), std(0xff7a1a), 0, 1.05, -5.46, sc); for (let i = -4; i < 5; i++) put(B(.03, 5, .05), std(0x0f1218), i * 2.4, 2.5, -5.48, sc);
  for (const x of [-3, 0, 3]) { const l = put(B(1.9, .05, .12), lit(0xfff4e2, 2.2), x, 3.75, -5.3, sc); l.castShadow = false; }
  for (const [x, z, h] of [[-4.6, -4.7, 1.25], [-3.5, -4.7, .95], [4.3, -4.7, 1.1]]) { const g = new T.Group(); g.position.set(x, 0, z); sc.add(g); put(RB(.95, h, .6), std(0x2f3541), 0, h / 2 + .06, 0, g); for (let y = .25; y < h - .05; y += .22) put(B(.8, .02, .03), std(0x9aa0aa, { metalness: .8 }), 0, y, .32, g); }

  // ---- carro: separa a carroceria (que sobe) do chassi
  const holder = new T.Group(); holder.rotation.y = Math.PI; sc.add(holder); const gt = makeCar(); holder.add(gt); const car = gt.children[0], shell = new T.Group(), P = {}; car.add(shell);
  for (const o of [...car.children]) if (o.isMesh) { const y = o.position.y; if (y === 0 || y > .88 || y === .36) shell.add(o); } gt.userData.rain.visible = false;
  car.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  const wells = []; car.children.forEach(h => { if (h.isGroup && h !== shell) h.children.forEach(o => { if (o.isMesh && o.position.x < -.05) wells.push(o); }); });
  const part = n => { const g = new T.Group(); car.add(g); return P[n] = g; };
  const alu = () => std(0xb6bcc6, { metalness: .85, roughness: .34 }), dark = () => std(0x23272f, { metalness: .4, roughness: .5 }), carbon = std(0x181b20, { roughness: .4 }), steel = std(0x59606c, { metalness: .7, roughness: .4 }), or = () => new T.MeshPhysicalMaterial({ color: 0xff5a08, roughness: .35, clearcoat: .8 });

  // chassi, gaiola e banco
  put(B(1.5, .07, 3.9), carbon, 0, .2, -.05, car); for (const s of [-1, 1]) { put(RB(.2, .24, 1.75), carbon, s * .72, .34, -.02, car); for (const z of [1.27, -1.24]) tube([[s * .28, .42, z], [s * .72, .36, z + .16]], .022, steel, car, 4), tube([[s * .28, .3, z], [s * .72, .3, z - .16]], .022, steel, car, 4), tube([[s * .4, .78, z], [s * .72, .42, z]], .035, std(0xd8d3ca), car, 4);
    tube([[s * .6, .24, -.52], [s * .58, .9, -.5], [s * .42, 1.13, -.42], [s * .4, 1.13, .1], [s * .58, .82, .72], [s * .6, .28, .86]], .024, steel, car, 60); tube([[s * .42, 1.12, -.42], [s * .5, .62, -1.5]], .02, steel, car, 6); }
  tube([[-.42, 1.13, -.42], [.42, 1.13, -.42]], .024, steel, car, 4); tube([[-.58, .82, .72], [.58, .82, .72]], .02, steel, car, 4); tube([[-.55, .35, -.52], [.44, 1.1, -.44]], .018, steel, car, 4);
  const seat = put(RB(.44, .1, .5, .05), std(0x14161b, { roughness: .9 }), -.3, .36, .02, car); const bk = put(RB(.44, .72, .1, .1), seat.material, -.3, .68, -.28, car); bk.rotation.x = -.25; for (const s of [-1, 1]) put(B(.05, .5, .012), std(0xff7a1a), -.3 + s * .08, .72, -.21, car).rotation.x = -.25;
  put(new T.TorusGeometry(.14, .018, 10, 30), std(0x0c0d10), -.3, .72, .44, car).rotation.x = -.4;
  put(RB(1.0, .3, .3), dark(), 0, .4, 1.75, car);

  // motor: V8 com capas laranja e cornetas de admissão
  { const g = part('motor'); put(RB(.42, .34, .66), dark(), 0, .46, -.93, g); for (const s of [-1, 1]) { const h = new T.Group(); h.position.set(s * .2, .66, -.93); h.rotation.z = -s * .62; g.add(h); put(RB(.2, .2, .64), alu(), 0, 0, 0, h); put(RB(.17, .08, .62, .03), or(), 0, .135, 0, h); for (let i = 0; i < 4; i++) { put(B(.15, .012, .02), alu(), 0, .182, -.22 + i * .147, h); tube([[s * .3, .58, -.71 - i * .147], [s * .43, .5, -.72 - i * .147], [s * .42, .34, -.85 - i * .12], [s * .33, .3, -1.35]], .024, std(0xa98f78, { metalness: .8, roughness: .35 }), g, 24); } }
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { put(Cy(.034, .16, 20), alu(), s * .06, .84, -.71 - i * .147, g); put(new T.TorusGeometry(.043, .011, 8, 24).rotateX(Math.PI / 2), alu(), s * .06, .925, -.71 - i * .147, g); put(Cy(.032, .01), std(0x050506), s * .06, .921, -.71 - i * .147, g); } put(Cy(.1, .05).rotateX(Math.PI / 2), alu(), 0, .48, -.57, g); }
  // câmbio e semieixos
  { const g = part('cambio'), a = alu(); put(new T.CylinderGeometry(.13, .2, .6, 8).rotateX(-Math.PI / 2), a, 0, .42, -1.6, g); for (let i = 0; i < 5; i++) put(new T.CylinderGeometry(.215 - i * .016, .215 - i * .016, .018, 8).rotateX(Math.PI / 2), a, 0, .42, -1.34 - i * .12, g); put(Cy(.17, .3).rotateZ(Math.PI / 2), a, 0, .36, -1.3, g); for (const s of [-1, 1]) { put(Cy(.026, .6).rotateZ(Math.PI / 2), alu(), s * .45, .345, -1.24, g); put(Cy(.06, .1).rotateZ(Math.PI / 2), dark(), s * .24, .345, -1.24, g); } put(RB(.12, .1, .16), or(), 0, .6, -1.55, g); }
  // tanque
  { const g = part('tanque'); put(RB(.82, .34, .5, .08), std(0x8d97a8, { metalness: .75, roughness: .3 }), 0, .5, 1.2, g); for (const x of [-.24, .24]) put(B(.06, .365, .525), dark(), x, .5, 1.2, g); put(Cy(.075, .06), or(), 0, .7, 1.2, g); put(Cy(.05, .02), alu(), 0, .74, 1.2, g); }
  // conexões: chicote de cabos ligando tudo
  { const g = part('conexoes'); const c = [0xff7a1a, 0xf3efe9, 0x5f8fd0]; for (const s of [-1, 1]) c.forEach((k, i) => { const o = i * .035; tube([[s * .36, .42 + o, 1.6], [s * .56, .44 + o, 1.1], [s * .73, .5 + o, .7], [s * .74, .5 + o, 0], [s * .73, .5 + o, -.5], [s * .4, .55 + o, -.62], [s * .16, .6 + o, -.6]], .014, std(k, { roughness: .6 }), g, 80); }); for (const s of [-1, 1]) for (const z of [.55, .05, -.4]) put(RB(.07, .15, .1, .02), dark(), s * .74, .53, z, g); }
  // telemetria: painel, central e antena
  const gr = document.createElement('canvas'); gr.width = 512; gr.height = 224; const gt2 = new T.CanvasTexture(gr); gt2.colorSpace = T.SRGBColorSpace;
  { const g = part('telemetria'); const d = new T.Group(); d.position.set(.16, .86, .62); d.rotation.set(-.35, 0, 0); g.add(d); put(RB(.6, .28, .05, .03), std(0x0c0d10), 0, 0, 0, d); const f = put(new T.PlaneGeometry(.55, .24), new T.MeshBasicMaterial({ map: gt2, toneMapped: false }), 0, 0, .031, d); f.castShadow = false; const f2 = f.clone(); f2.rotation.y = Math.PI; f2.position.z = -.031; d.add(f2); put(RB(.28, .12, .2), alu(), .35, .32, .3, g); put(Cy(.008, .42), std(0x0c0d10), .42, 1.3, -.42, g); put(Cy(.02, .03), or(), .42, 1.52, -.42, g); }
  // roda dianteira solta, deixando o freio à mostra
  const hub = car.children.filter(h => h.isGroup && h.position.z > 1 && h.position.x > .5 && Math.abs(h.position.y - .345) < .01)[0], spin = hub.children[0];
  { const g = part('rodas'); const w = new T.Group(); [...spin.children].forEach(o => { if (!(Math.abs(o.position.x - .03) < .001)) w.add(o); }); w.position.set(1.42, .335, 2.3); w.rotation.set(0, -.5, .16); g.add(w); }
  { const g = part('freios'); g.position.copy(hub.position); g.rotation.copy(hub.rotation); hub.children.filter(o => o.isMesh && o.position.x > 0).forEach(o => { o.material = or(); o.scale.set(1.3, 1.15, 1.1); g.add(o); }); [...spin.children].forEach(o => { o.material = std(0x9da3ad, { metalness: .85, roughness: .3 }); g.add(o); }); put(Cy(.07, .09).rotateZ(Math.PI / 2), dark(), .06, 0, 0, g); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; put(Cy(.009, .034, 8).rotateZ(Math.PI / 2), std(0x15171b), .03, Math.cos(a) * .14, Math.sin(a) * .14, g); } }
  put(RB(.16, .2, .16, .02), or(), .55, .1, 1.27, car);   // cavalete

  // ---- foco: [câmera, alvo, ponto da etiqueta]
  const V = (...a) => new T.Vector3(...a), look = {
    geral: [V(5.6, 2.7, 6.4), V(0, 1.12, 0)], motor: [V(2.5, 1.95, -2.5), V(0, .62, -.95), V(0, .98, -.93)], cambio: [V(2, 1.35, -3.6), V(0, .45, -1.45), V(0, .72, -1.6)], tanque: [V(2.3, 1.75, 3.6), V(0, .5, 1.15), V(0, .8, 1.2)],
    conexoes: [V(3.7, 1.35, .5), V(.5, .55, .1), V(.74, .66, .05)], telemetria: [V(1.4, 1.5, -1.6), V(.15, .85, .55), V(.16, 1.03, .62)], freios: [V(3.3, .95, .75), V(.8, .4, 1.25), V(.9, .58, 1.27)], rodas: [V(4.3, .95, 4.1), V(1.3, .38, 2.2), V(1.45, .74, 2.3)] };
  tags.innerHTML = items.map(b => `<button type="button" tabindex="-1" data-p="${b.dataset.p}"><i></i><span></span></button>`).join(''); const spots = [...tags.children];
  const nameTags = () => items.forEach((b, i) => spots[i].lastChild.textContent = b.querySelector('b').textContent); nameTags(); document.addEventListener('idioma', nameTags);
  let sel = null, up = calm.matches ? 1 : 0, turn = 0, spinTo = 0, on = false, last = 0, W, H, wide, t = 0; const eye = look.geral[0].clone(), aim = look.geral[1].clone(), glow = {};
  for (const [n, g] of Object.entries(P)) { const ms = new Set(); g.traverse(o => { if (o.isMesh && o.material.emissive) { o.material = o.material.clone(); ms.add(o.material); } }); glow[n] = { ms: [...ms].map(m => [m, m.color.clone()]), k: 0, d: 1 }; }
  const pick = n => { sel = sel === n ? null : n; turn = spinTo = 0; items.forEach(b => b.setAttribute('aria-pressed', b.dataset.p === sel)); spots.forEach(b => b.classList.toggle('on', b.dataset.p === sel)); };
  [...items, ...spots].forEach(b => b.onclick = () => pick(b.dataset.p));
  let drag = null; canvas.addEventListener('pointerdown', e => { drag = [e.clientX, spinTo]; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', e => { if (drag) spinTo = drag[1] - (e.clientX - drag[0]) * .008; }); for (const k of ['pointerup', 'pointercancel']) canvas.addEventListener(k, () => drag = null);
  const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; wide = innerWidth > 820; R.setPixelRatio(Math.min(devicePixelRatio, 1.6)); R.setSize(W, H, false); cam.aspect = W / H; cam.fov = wide ? 30 : 34; if (wide) cam.setViewOffset(W, H, -W * .2, 0, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }; new ResizeObserver(size).observe(canvas); size();
  new IntersectionObserver(e => on = e[0].isIntersecting, { threshold: .15 }).observe(canvas);
  const Y = V(0, 1, 0), tmp = V(), x = gr.getContext('2d');
  function plot() { x.fillStyle = '#0b1016'; x.fillRect(0, 0, 512, 224); x.strokeStyle = '#27303c'; x.lineWidth = 2; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(0, i * 56); x.lineTo(512, i * 56); x.stroke(); } [['#ff7a1a', 90, 1], ['#f3efe9', 155, 1.7]].forEach(([c, y, f]) => { x.strokeStyle = c; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 64; i++) { const q = i * .22 * f + t * 2; x.lineTo(i * 8, y + Math.sin(q) * 20 + Math.sin(q * 2.7) * 12); } x.stroke(); }); gt2.needsUpdate = true; }
  plot();
  function tick(now) {
    requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (!on || document.hidden) return; t += calm.matches ? 0 : dt;
    const go = k => calm.matches ? 1 : 1 - Math.exp(-dt * k);
    up += (1 - up) * go(1.7); shell.position.y = up * 1.18; shell.rotation.x = up * -.03; wells.forEach(w => w.visible = up < .03);
    turn += (spinTo - turn) * go(6); const f = look[sel || 'geral'], far = wide ? 1 : sel ? 1.15 : 1.12;
    tmp.copy(f[0]).sub(f[1]).multiplyScalar(far).applyAxisAngle(Y, turn + (sel ? 0 : Math.sin(t * .25) * .16)).add(f[1]); eye.lerp(tmp, go(3)); aim.lerp(f[1], go(3)); cam.position.copy(eye); cam.lookAt(aim);
    for (const [n, g] of Object.entries(glow)) { g.k += ((sel === n ? 1 : 0) - g.k) * go(6); g.d += ((sel && sel !== n ? .4 : 1) - g.d) * go(6); g.ms.forEach(([m, c]) => { m.color.copy(c).multiplyScalar(g.d); m.emissive.setRGB(1, .36, .06).multiplyScalar(g.k * (.1 + .05 * Math.sin(t * 4))); }); }
    if (!calm.matches && t % .1 < dt) plot();
    R.render(sc, cam);
    spots.forEach(b => { tmp.copy(look[b.dataset.p][2]).project(cam); b.style.transform = `translate(${((tmp.x + 1) / 2 * W).toFixed(1)}px,${((1 - tmp.y) / 2 * H).toFixed(1)}px)`; b.style.opacity = up < .75 || (sel && sel !== b.dataset.p) ? 0 : 1; });
  }
  requestAnimationFrame(tick);
}
