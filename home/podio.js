// Chegada: depois da bandeirada o carro estaciona, Rodrigo sai e encontra no pódio quem visita o site: aperto de mão, abraço e troféus para o alto.
// Tudo em metros, no eixo do grupo: x = direita, y = altura, +z = para quem chega.
import * as T from './three.js';
import { makeDriver, GUEST } from './piloto.js';

export const SCENE = 15, PARTY = 22;               // segundos até a pose final; fim dos confetes
const clamp = T.MathUtils.clamp, ease = t => t * t * (3 - 2 * t), part = (t, a, b) => ease(clamp((t - a) / (b - a), 0, 1));
const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .55, ...o });
const glow = (color, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k), toneMapped: false });
const put = (g, m, x, y, z, to) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o; };
const box = (w, h, d) => new T.BoxGeometry(w, h, d);

function makeTrophy() {
  const g = new T.Group(), gold = std(0xf2b43a, { metalness: .85, roughness: .25, emissive: 0x5a3500, emissiveIntensity: .6 });
  put(new T.CylinderGeometry(.075, .09, .07, 20), std(0x17191f), 0, .035, 0, g);
  put(new T.LatheGeometry([[.02, .07], [.05, .08], [.018, .13], [.018, .19], [.07, .23], [.105, .31], [.115, .41], [.105, .41], [.09, .31], [0, .24]].map(p => new T.Vector2(...p)), 28), gold, 0, 0, 0, g); gold.side = T.DoubleSide;
  for (const s of [-1, 1]) { const h = put(new T.TorusGeometry(.055, .011, 8, 20), gold, s * .125, .33, 0, g); h.scale.x = .8; }
  return g;
}

// signs: lista de funções que repintam os textos quando a fonte carrega ou o idioma muda
export function makePodium({ paint, signs, font, txt }) {
  const root = new T.Group(), top = .95, mid = .5, low = .34;
  const base = std(0x20252f, { roughness: .45, metalness: .2 }), edge = glow(0xff7a1a, 1.5), deck = std(0x3a4150, { roughness: .6 });
  const step = (x, w, h) => { put(box(w, h, 1.9), base, x, h / 2, 0, root); put(box(w - .06, .02, 1.84), deck, x, h + .01, 0, root); put(box(w, .035, .03), edge, x, h - .04, .96, root); };
  step(0, 3.2, top); step(-2.6, 2, mid); step(2.6, 2, low);
  put(box(.42, .645, 1.3), base, 1.81, .3225, 0, root); put(box(.42, .035, .03), edge, 1.81, .6, .66, root); put(box(.42, .725, 1.3), base, -1.81, .3625, 0, root); put(box(.42, .035, .03), edge, -1.81, .68, .66, root); put(box(.4, .25, 1.3), base, -3.8, .125, 0, root); put(box(.4, .035, .03), edge, -3.8, .215, .66, root); put(box(.4, .17, 1.3), base, 3.8, .085, 0, root); put(box(.4, .035, .03), edge, 3.8, .14, .66, root);
  const face = (w, h, x, y, px, draw) => { const m = new T.MeshBasicMaterial({ toneMapped: false, transparent: true }), o = put(new T.PlaneGeometry(w, h), m, x, y, .962, root); signs.push(() => { m.map?.dispose(); m.map = paint(px, Math.round(px * h / w), draw); m.needsUpdate = true; }); names.push(m); return o; }, names = [];
  const write = (x, s, px, py, size, color, max) => { x.font = `750 ${size}px ${font}`; x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, px, py, max); };
  face(3.1, .78, 0, .45, 1240, (x, w, h) => { x.fillStyle = '#11151b'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff7a1a'; x.fillRect(0, 0, w / 2 - 6, h); write(x, txt('you'), w / 4, h / 2 + 8, 150, '#17100a', w / 2 - 70); write(x, 'Rodrigo', w * .75, h / 2 + 8, 150, '#f6f2ec', w / 2 - 70); });
  face(1.9, .34, -2.6, .22, 760, (x, w, h) => write(x, '2', w / 2, h / 2 + 6, 120, '#aab2c0')); face(1.9, .24, 2.6, .15, 760, (x, w, h) => write(x, '3', w / 2, h / 2 + 5, 92, '#aab2c0'));
  // painel do fundo, com a bandeirada
  put(box(9, 4.6, .16), std(0x5c6882, { roughness: .75 }), 0, 2.35, -1.55, root);
  const flag = paint(1440, 160, (x, w, h) => { for (let a = 0; a < 36; a++) for (let b = 0; b < 4; b++) { x.fillStyle = (a + b) % 2 ? '#f6f2ec' : '#101318'; x.fillRect(a * 40, b * 40, 40, 40); } });
  put(new T.PlaneGeometry(8.9, .99), new T.MeshBasicMaterial({ map: flag, color: 0xd0d0d0, toneMapped: false }), 0, 4.1, -1.46, root); put(box(8.9, .05, .04), edge, 0, 3.55, -1.45, root);
  for (const x of [-4.1, 4.1]) { put(box(.09, 4.4, .06), glow(0xffd9ae, 1.6), x, 1.2, -1.42, root).scale.y = .5; }
  // o lugar vago: um anel aceso e o segundo troféu
  const ring = put(new T.TorusGeometry(.42, .022, 8, 48).rotateX(Math.PI / 2), glow(0xff8a35, 1.7), -.4, top + .035, 0, root);
  const beam = put(new T.CylinderGeometry(.42, .42, 1.9, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: .2 } }, vertexShader: 'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float h;uniform float k;void main(){gl_FragColor=vec4(1.,.5,.16,k*pow(1.-h,1.6));}' }), -.4, top + .98, 0, root);
  // cada troféu espera em um pedestal, ao lado de quem vai erguer
  const PX = .97, PZ = .4, PH = .9; for (const s of [-1, 1]) { put(box(.24, PH, .24), base, s * PX, top + PH / 2, PZ, root); put(box(.24, .03, .02), edge, s * PX, top + PH - .035, PZ + .12, root); }
  let man = null, guest = null, job = null; const cup = makeTrophy(), cup2 = makeTrophy(), tmp = new T.Vector3(), look = new T.Vector3(); for (const c of [cup, cup2]) { c.scale.setScalar(1.15); root.add(c); }
  // no peito e acima da cabeça de quem visita: "Você" (espelhado no macacão, porque o corpo também é)
  const tag = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false, toneMapped: false })); tag.scale.set(1.15, .575, 1); root.add(tag);
  const chest = () => paint(1024, 384, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.translate(w, 0); x.scale(-1, 1); write(x, txt('you').toUpperCase(), w / 2, h / 2 + 20, 340, '#f00', w - 60); });
  signs.push(() => {
    tag.material.map?.dispose(); tag.material.map = paint(512, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#f6f2ec'; x.beginPath(); x.roundRect(40, 24, w - 80, 168, 26); x.fill(); x.beginPath(); x.moveTo(w / 2 - 30, 190); x.lineTo(w / 2 + 30, 190); x.lineTo(w / 2, 236); x.fill(); write(x, txt('you'), w / 2, 114, 122, '#17100a', w - 120); }); tag.material.needsUpdate = true;
    if (guest) { const m = guest.fabric.userData.mk; m.value.dispose(); m.value = chest(); }
  });
  const n = 170, conf = new T.InstancedMesh(new T.PlaneGeometry(.09, .15), new T.MeshBasicMaterial({ side: T.DoubleSide, toneMapped: false }), n), o = new T.Object3D(), bits = [];
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1; bits.push({ x: s * 4, vx: -s * (1.2 + rnd() * 4.4), vy: 6 + rnd() * 4.5, vz: .4 + rnd() * 2.8, w: rnd() * 6, d: rnd() * .7, f: 1.1 + rnd() * .7 }); conf.setColorAt(i, new T.Color([0xff7a1a, 0xf6f2ec, 0xffb067, 0x8b95a8][i % 4])); }
  conf.frustumCulled = false; root.add(conf);

  // caminhos até o pódio; a altura acompanha os degraus de cada lado
  const path = p => new T.CatmullRomCurve3(p.map(p => new T.Vector3(p[0], 0, p[1])), false, 'centripetal'), NEAR = .47, HUG = .33;
  const way = path([[4.35, 2.6], [4.12, 2.95], [3.86, 3.06], [3.72, 2.72], [3.86, 1.9], [3.95, 1.1], [3.66, .5], [3.1, .27], [2.2, .14], [1.4, -.02], [NEAR, 0]]), way2 = path([[-5.7, -1.7], [-5.5, -.7], [-4.9, .1], [-4.2, .28], [-3.2, .25], [-2.2, .14], [-1.4, -.02], [-NEAR, 0]]);
  const rise = (x, a, b, c, d) => a * part(-x, -4.12, -3.86) + b * part(-x, -3.72, -3.46) + c * part(-x, -2.16, -1.88) + d * part(-x, -1.74, -1.44), level = x => x > 0 ? rise(x, .17, .17, .305, .305) : rise(-x, .25, .25, .225, .225);
  // Rodrigo começa a sair, a andar, fecha a porta; quem visita entra; aperto de mão; pegam os troféus; erguem abraçados; confetes
  const OUT = 2.95, W0 = 5.3, WD = 4.9, SHUT = 6.55, G0 = 4.7, GD = 4.75, HI = 9.95, BYE = 11.5, GET = 12.4, UP0 = 12.55, FUN = 13.4, turns = new Map();
  let last = -9;
  // anda pelo caminho c entre t0 e t0 + time; no fim olha para a outra pessoa e, depois do aperto de mão, para a frente
  function walk(who, c, t0, time, t, dt, s, first) {
    const W = c.getLength(), w = clamp((t - t0) / time, 0, 1), k = w < .1 ? w * w / .2 : w > .88 ? .94 - (1 - w) ** 2 / .24 : w - .05, f = clamp(k / .94, 0, 1), p = c.getPointAt(f), a = c.getTangentAt(f), face = part(t, BYE, BYE + .65), close = part(t, UP0 + .25, UP0 + 1.1), up = part(t, UP0, UP0 + 1);
    let turn = turns.get(who) ?? first, want = w < .95 ? Math.atan2(a.x, a.z) : T.MathUtils.lerp(T.MathUtils.lerp(-s * Math.PI / 2, s * .5, face), -s * .06, close); while (want - turn > Math.PI) want -= 2 * Math.PI; while (want - turn < -Math.PI) want += 2 * Math.PI;
    turn += (want - turn) * (dt && Math.abs(t - last) < 1 ? 1 - Math.exp(-dt * 7) : 1); p.x += s * (HUG - NEAR) * close; p.y = level(p.x);
    const x = Math.abs(p.x), side = Math.sin(Math.PI * face) + Math.sin(Math.PI * close), go = Math.max(part(w, 0, .06) * (1 - part(w, .92, 1)), side * .3), climb = clamp((level(s * Math.max(0, x - .16)) - level(s * (x + .1))) * 5, 0, 1);
    who.pose(f * W + (face + close) * .68, go, up, climb, t + (s < 0 ? .5 : 0)); return { p, turn, up };
  }
  const place = (who, p, turn) => { turns.set(who, turn); who.g.position.copy(p); who.g.rotation.y = turn; };
  // o troféu só sai do pedestal quando a mão já está nele
  const lift = (c, who, s, t) => { c.position.set(s * PX, top + PH, PZ); c.rotation.y = 0; const k = part(t, GET - .06, GET + .1); if (k > 0) { who.g.updateWorldMatrix(true, true); root.worldToLocal(who.hold.getWorldPosition(tmp)); tmp.y -= .2; c.position.lerp(tmp, k); } };

  return {
    root,
    // estacionamento: uma curva só, da pista até a vaga à direita do pódio, que começa na velocidade em que o carro vem
    plan(x0, z0, dir, v0) {
      const far = T.MathUtils.clamp((5.5 - x0) / (dir.x || 1e-3), 5, 40), C = [x0 + dir.x * far, z0 + dir.z * far], P = (x, z) => new T.Vector3(x, 0, z), a = P(x0, z0), b = P(5.5, 2.4), m = P(C[0], Math.max(8, C[1]));
      const c = new T.CubicBezierCurve3(a, a.clone().lerp(m, .72), b.clone().lerp(P(5.5, m.z), .72), b), L = c.getLength(), v = T.MathUtils.clamp(v0, 7, 20), time = T.MathUtils.clamp(1.2 * L / v, 3, 4.4);
      return { time, at(t) { const k = clamp(t / time, 0, 1), s = (k ** 3 - 2 * k * k + k) * v * time + (3 * k * k - 2 * k ** 3) * L, q = clamp(s / L, 0, 1), p = c.getPointAt(q), d = c.getTangentAt(q), n = c.getTangentAt(Math.min(1, q + .04)), a = Math.atan2(-d.x, -d.z); return { x: p.x, z: p.z, a, s, steer: Math.atan2(-n.x, -n.z) - a, stop: k > .55 && k < 1 ? 1 : 0 }; } };
    },
    build(now) {                                      // now: preciso já; sem ele, faz em fatias de poucos milissegundos
      if (man) return Promise.resolve(); job ||= (function* () { const a = yield* makeDriver(), b = yield* makeDriver(GUEST, chest()); return [a, b]; })();
      const run = ms => { const end = performance.now() + ms; let s; do s = job.next(); while (!s.done && performance.now() < end); if (s.done && !man) { [man, guest] = s.value; man.g.scale.setScalar(1.06); guest.g.scale.set(-1.04, 1.04, 1.04); for (const p of [man, guest]) { root.add(p.g); p.pose(0, 0, 0, 0, 0); } } return !!man; };
      if (now) { run(1e9); return Promise.resolve(); }
      return new Promise(ok => { let was = performance.now(); const step = () => { const now = performance.now(), ms = clamp((now - was) * .25, 5, 40); was = now; man || run(ms) ? ok() : setTimeout(step, 12); }; step(); });
    },
    // liga tudo por um instante, para a placa de vídeo preparar os materiais antes da hora
    warm(f) { const was = [man.g, guest.g, tag, cup, cup2, conf].map(o => [o, o.visible]); was.forEach(w => w[0].visible = true); try { f(); } finally { was.forEach(([o, v]) => o.visible = v); } },
    update(t, dt) {
      // t: 2,3 = carro parado; a porta abre, quem pilota sai, empurra a porta, dá a volta nela e sobe no pódio
      this.build(true); const e = t - OUT, A = walk(man, way, W0, WD, t, dt, 1, Math.PI), B = walk(guest, way2, G0, GD, t, dt, -1, 0), ew = 1 - part(e, 2.2, 2.6);
      if (ew > 0) { const q = man.exit(Math.max(0, e), ew); A.p.x += (5.5 - q.x - A.p.x) * ew; A.p.z += (2.4 - q.z - A.p.z) * ew; if (e < 2.45) A.turn = Math.PI + q.yaw; }
      man.push(part(t, SHUT - .35, SHUT) * (1 - part(t, SHUT + .4, SHUT + .75))); place(man, A.p, A.turn); place(guest, B.p, B.turn); last = t; man.g.visible = t > 2.3; guest.g.visible = t > G0;
      // aperto de mão: as duas mãos direitas se encontram no meio
      const hi = part(t, HI, HI + .55) * (1 - part(t, BYE - .25, BYE + .2));
      if (hi > 0) {
        const y = top + 1.12 + Math.sin(clamp((t - HI - .6) / .9, 0, 1) * Math.PI * 4) * .035, X = root.getWorldQuaternion(new T.Quaternion()), n = tmp.set(0, 0, 1).applyQuaternion(X).clone();
        man.reach(1, root.localToWorld(look.set(.085, y, -.015)), n, hi); guest.reach(0, root.localToWorld(look.set(-.085, y, .025)), n.clone().negate(), hi);
        const bow = Math.sin(clamp((t - HI - .5) / 1, 0, 1) * Math.PI) * .16; man.nod(bow, 0); guest.nod(bow, 0);
      }
      const get = part(t, GET - .55, GET - .02) * (1 - part(t, UP0, UP0 + .55)), hug = part(t, UP0 - .1, UP0 + .2), X = root.getWorldQuaternion(new T.Quaternion()), dir = (x, y, z) => new T.Vector3(x, y, z).normalize().applyQuaternion(X), at = (x, y, z) => root.localToWorld(look.set(x, y, z));
      for (const [who, s] of [[man, 1], [guest, -1]]) {
        if (get > 0) { who.nod(get * .3, 0); who.reach(0, at(s * (PX - .06), top + PH + .23, PZ - .09), dir(-s * .2, 0, 1), get); }       // mão na haste do troféu
        if (hug > 0) {                               // braço de dentro: gira solto a partir do ombro, por trás, e pousa; um por cima, no ombro, o outro por baixo, nas costas
          const over = s > 0, k = over ? part(t, UP0 + .05, UP0 + 1.05) : part(t, UP0 + .3, UP0 + 1.25), S = [s * (Math.abs(who.g.position.x) - .195), top + (over ? 1.5 : 1.47), -.01], E = over ? [-.41, top + 1.56, -.13] : [.28, top + 1.2, -.18], end = E.map((v, i) => v - S[i]), R = Math.hypot(...end);
          const a = (1 - k) ** 2, b = 2 * k * (1 - k), c = k * k, d = [[-s * .1, -1, -.12], [-s * .62, over ? -.35 : -.75, -.72]], v = end.map((e, i) => a * d[0][i] + b * d[1][i] + c * e / R), n = Math.hypot(...v), r = Math.min(.555, .535 * (1 - c) + R * c);
          who.reach(1, at(...v.map((q, i) => S[i] + q / n * r)), over ? dir(0, -.8 * c, .6) : dir(0, 0, 1), hug, .8, 1);
        }
      }
      lift(cup, man, 1, t); lift(cup2, guest, -1, t);
      tag.visible = guest.g.visible; if (tag.visible) { tag.material.opacity = part(t, G0 + .3, G0 + 1) * (1 - part(t, UP0 - .1, UP0 + .5)); tag.position.set(B.p.x, B.p.y + 2.28, B.p.z); }
      names.forEach(m => m.opacity = part(t, 7.3, 8.9));       // os nomes acendem quando a câmera chega ao pódio
      const party = t > FUN + .2 ? Math.sin((t - FUN - .2) * 4.6) * .07 * clamp((PARTY - t) / 2, 0, 1) : 0; beam.material.uniforms.k.value = .2 + .16 * part(t, UP0, UP0 + 1) - .12 * part(t, G0 + GD - 1, G0 + GD) * (1 - part(t, UP0, UP0 + 1)); ring.scale.setScalar(1 + party * .5);
      conf.visible = t > FUN && t < PARTY;
      if (conf.visible) { bits.forEach((b, i) => { const q = Math.max(0, t - FUN - b.d), f = 1 - Math.exp(-q * 1.5), y = .5 + b.vy * f / 1.5 - b.f * q * .95; o.position.set(b.x + b.vx * f / 1.5 * 1.5 + Math.sin(q * 3 + b.w) * .12, q > 0 ? Math.max(.04, y) : -9, -.4 + b.vz * f); o.rotation.set(y > .05 ? q * 5 + b.w : Math.PI / 2, y > .05 ? q * 3.4 : 0, b.w); o.updateMatrix(); conf.setMatrixAt(i, o.matrix); }); conf.instanceMatrix.needsUpdate = true; }
      return part(t, 2.35, 3.25) * (1 - part(t, SHUT, SHUT + .65));          // quanto a porta está aberta
    },
  };
}
