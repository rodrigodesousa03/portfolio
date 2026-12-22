// =============================================
// PISTAS — mapa-múndi com o traçado real de cada circuito
// Uma única câmera vai do mundo inteiro até a pista em escala real.
// Traçados: OpenStreetMap (ODbL). Continentes: Natural Earth. Dados em mapa.json.
// =============================================
const TrackMap = (function () {
  const root = document.getElementById('mapa');
  if (!root) return { render() {} };
  const cv = root.querySelector('canvas'), x = cv.getContext('2d'), stage = cv.parentElement;
  const panel = root.querySelector('.mapa-painel'), tip = root.querySelector('.mapa-dica'), regionsEl = root.querySelector('.mapa-regioes');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const C = { sea: '#10131a', land: '#262c37', line: '#414957', orange: css('--orange'), text: css('--text') };

  const mx = lon => lon / 360 + .5, my = lat => .5 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / (2 * Math.PI);
  const REGIONS = [['world', null], ['br', ['BR']], ['eu', ['IT', 'ES', 'BE', 'GB', 'FR', 'AT', 'DE', 'PT', 'NL', 'HU', 'NO', 'MC', 'TR']], ['na', ['US', 'CA', 'MX']], ['as', ['JP', 'TH', 'AU', 'BH']]];
  const METRICS = { corridas: 'races', vitorias: 'wins', podios: 'podiums', poles: 'poles', fastLaps: 'fastlaps', hatTricks: 'hattricks', abandonos: null };

  let W = 0, H = 0, world = null, geo = {}, list = [], byName = new Map(), t = null, h = null;
  let cam = { x: .5, y: .4, k: 800 }, fly = null, sel = null, hover = null, metric = 'corridas', region = 'world', touched = false;
  let raf = 0, last = 0, selT = 0, visible = false, boxes = [];

  // ---- dados
  function decode(a, q) {
    const p = new Float64Array(a.length); let lon = 0, lat = 0;
    for (let i = 0; i < a.length; i += 2) { lon += a[i]; lat += a[i + 1]; p[i] = mx(lon / q); p[i + 1] = my(lat / q); }
    return p;
  }
  const ready = fetch('mapa.json' + new URL(document.currentScript.src).search).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
    const path = a => { const P = new Path2D(); a.forEach(l => { const p = decode(l, 50); for (let i = 0; i < p.length; i += 2) P[i ? 'lineTo' : 'moveTo'](p[i] * 1e3, p[i + 1] * 1e3); }); return P; };
    world = { land: path(d.land), bord: path(d.bord) };
    for (const [n, g] of Object.entries(d.tracks)) {
      const o = { c: g.c, km: g.km };
      if (g.d) {
        const p = o.p = decode(g.d, 1e5); let a = 9, b = 9, c = -9, e = -9;
        for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); e = Math.max(e, p[i + 1]); }
        o.x = (a + c) / 2; o.y = (b + e) / 2; o.w = c - a; o.h = e - b; o.len = [0];
        for (let i = 2; i < p.length; i += 2) o.len.push(o.len[i / 2 - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]));
      } else if (g.p) { o.x = mx(g.p[0]); o.y = my(g.p[1]); o.w = o.h = 1e-6; }
      geo[n] = o;
    }
  }).catch(err => console.error('Mapa das pistas:', err));

  // ---- câmera
  function fit(items, pad) {
    const g = items.filter(i => i.x !== undefined); if (!g.length) return cam;
    const a = Math.min(...g.map(i => i.x - i.w / 2)), c = Math.max(...g.map(i => i.x + i.w / 2)), b = Math.min(...g.map(i => i.y - i.h / 2)), e = Math.max(...g.map(i => i.y + i.h / 2));
    const k = Math.min((W - pad * 2) / Math.max(c - a, 1e-7), (H - pad * 2) / Math.max(e - b, 1e-7));
    return { x: (a + c) / 2, y: (b + e) / 2, k: Math.min(k, 6e7) };
  }
  const homeCam = () => fit(list.map(i => i.g).filter(Boolean), Math.min(W * .09, 70));
  // caminho suave de zoom e deslocamento (van Wijk e Nuij)
  function flyTo(to) {
    if (still.matches || !visible) { cam = { ...to }; fly = null; return wake(); }
    const w0 = W / cam.k, w1 = W / to.k, dx = to.x - cam.x, dy = to.y - cam.y, d2 = dx * dx + dy * dy, d1 = Math.sqrt(d2), r = 1.3, from = { ...cam }; let S, f;
    if (d1 < 1e-9 * 1 || d1 / w0 < 1e-6) { S = Math.log(w1 / w0) / r; f = s => ({ x: from.x + dx * s / (S || 1), y: from.y + dy * s / (S || 1), k: W / (w0 * Math.exp(r * s)) }); }
    else {
      const b0 = (w1 * w1 - w0 * w0 + r ** 4 * d2) / (2 * w0 * r * r * d1), b1 = (w1 * w1 - w0 * w0 - r ** 4 * d2) / (2 * w1 * r * r * d1);
      const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1); S = (r1 - r0) / r;
      f = s => { const c0 = Math.cosh(r0), u = w0 / (r * r * d1) * (c0 * Math.tanh(r * s + r0) - Math.sinh(r0)); return { x: from.x + u * dx, y: from.y + u * dy, k: W * Math.cosh(r * s + r0) / (w0 * c0) }; };
    }
    fly = { f, S, to: { ...to }, t: 0, T: Math.min(2.6, Math.max(.6, Math.abs(S) * .21)) }; wake();
  }
  const sx = X => (X - cam.x) * cam.k + W / 2, sy = Y => (Y - cam.y) * cam.k + H / 2;

  // ---- desenho
  function trace(g, k, cx, cy, upTo) {
    const p = g.p; x.beginPath();
    for (let i = 0; i < p.length; i += 2) {
      let X = p[i], Y = p[i + 1];
      if (upTo !== undefined && g.len[i / 2] > upTo) { const a = g.len[i / 2 - 1], f = (upTo - a) / (g.len[i / 2] - a); X = p[i - 2] + (X - p[i - 2]) * f; Y = p[i - 1] + (Y - p[i - 1]) * f; x.lineTo((X - g.x) * k + cx, (Y - g.y) * k + cy); break; }
      x[i ? 'lineTo' : 'moveTo']((X - g.x) * k + cx, (Y - g.y) * k + cy);
    }
  }
  function pointAt(g, d) {
    let a = 0, b = g.len.length - 1; while (b - a > 1) { const m = (a + b) >> 1; g.len[m] > d ? b = m : a = m; }
    const f = (d - g.len[a]) / (g.len[b] - g.len[a] || 1); return [g.p[a * 2] + (g.p[b * 2] - g.p[a * 2]) * f, g.p[a * 2 + 1] + (g.p[b * 2 + 1] - g.p[a * 2 + 1]) * f];
  }
  function draw(dt) {
    const dpr = cv.width / W; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = C.sea; x.fillRect(0, 0, W, H);
    // de muito perto a linha da costa é grosseira demais: vira chão liso
    const near = Math.min(1, Math.max(0, Math.log(cam.k / 4e4) / Math.log(12)));
    if (world && near < 1) {
      const k = cam.k / 1e3; x.setTransform(dpr * k, 0, 0, dpr * k, dpr * (W / 2 - cam.x * cam.k), dpr * (H / 2 - cam.y * cam.k));
      x.fillStyle = C.land; x.fill(world.land, 'evenodd'); x.strokeStyle = C.line; x.lineWidth = 1 / k; x.lineJoin = 'round'; x.stroke(world.bord); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (near) { x.globalAlpha = near; x.fillStyle = C.land; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    x.lineCap = x.lineJoin = 'round';

    // cada pista é o próprio desenho; quando não cabe ao lado das vizinhas, vira um ponto
    boxes = []; const small = W < 600, lo = small ? 17 : 22, hi = small ? 40 : 58, max = Math.max(1, ...list.map(i => i.v)); let busy = false;
    const vis = list.filter(i => i.g && i.g.x !== undefined).map(i => ({ i, X: sx(i.g.x), Y: sy(i.g.y) })).filter(o => o.X > -80 && o.X < W + 80 && o.Y > -80 && o.Y < H + 80);
    vis.sort((a, b) => (b.i.pista === sel) - (a.i.pista === sel) || b.i.v - a.i.v);
    for (const o of vis) {
      const { i } = o, g = i.g, real = Math.max(g.w, g.h) * cam.k, size = i.v ? lo + (hi - lo) * Math.sqrt(i.v / max) : 0;
      o.s = Math.max(real, size); const w = g.p ? o.s * g.w / Math.max(g.w, g.h) : 0, q = g.p ? o.s * g.h / Math.max(g.w, g.h) : 0;
      const me = i.pista === sel, dim = sel && !me;
      const box = [o.X - w / 2 - 5, o.Y - q / 2 - 5, o.X + w / 2 + 5, o.Y + q / 2 + 5];
      const free = b => !boxes.some(c => c.b[0] < b[2] && c.b[2] > b[0] && c.b[1] < b[3] && c.b[3] > b[1]);
      const full = me || (g.p && size && !dim && free(box)) || (dim && real > 60 && g.p && Math.hypot(g.x - geo[sel].x, g.y - geo[sel].y) > (geo[sel].w + geo[sel].h) / 2 && free(box));
      i.a += ((full ? 1 : 0) - i.a) * Math.min(1, still.matches ? 1 : dt * 9); if (Math.abs(i.a - (full ? 1 : 0)) > .01) busy = true;
      if (i.a > .02 && g.p) {
        x.globalAlpha = i.a * (dim ? .45 : 1); x.strokeStyle = dim ? '#8b93a1' : hover === i.pista && !me ? C.text : C.orange;
        const kk = o.s / Math.max(g.w, g.h);
        if (me) {
          const L = g.len.at(-1), done = still.matches ? 1 : Math.min(1, Math.max(0, (selT - .1) / 1.9)), lw = Math.min(9, Math.max(3, o.s / 60));
          trace(g, kk, o.X, o.Y); x.strokeStyle = '#4c5566'; x.lineWidth = lw + 5; x.stroke(); x.strokeStyle = '#14171d'; x.lineWidth = lw + 1; x.stroke();
          const e = 1 - (1 - done) ** 2; if (e > 0) { trace(g, kk, o.X, o.Y, e < 1 ? L * e : undefined); x.strokeStyle = C.orange; x.lineWidth = lw; x.stroke(); }
          if (!still.matches && real > 60) { const d = done < 1 ? L * e : L * (((selT - 2) / 14) % 1), c = pointAt(g, d); x.fillStyle = C.text; x.beginPath(); x.arc((c[0] - g.x) * kk + o.X, (c[1] - g.y) * kk + o.Y, lw * .95 + 2, 0, 7); x.fill(); busy = true; }
        } else { trace(g, kk, o.X, o.Y); x.lineWidth = Math.min(4, 1.5 + o.s / 55); x.stroke(); }
        x.globalAlpha = 1;
      }
      if (i.a < .98) { const r = i.v ? 3.5 : 2.5; x.globalAlpha = (1 - i.a) * (dim ? .5 : 1); x.fillStyle = C.sea; x.beginPath(); x.arc(o.X, o.Y, r + 1.5, 0, 7); x.fill(); x.fillStyle = hover === i.pista ? C.text : !i.v || dim ? '#8b93a1' : C.orange; x.beginPath(); x.arc(o.X, o.Y, r, 0, 7); x.fill(); x.globalAlpha = 1; }
      boxes.push({ i, X: o.X, Y: o.Y, full, me, b: full ? box : [o.X - 6, o.Y - 6, o.X + 6, o.Y + 6] });
    }
    // nomes só onde sobra espaço
    if (!sel) {
      x.font = `600 13px ${css('--font')}`; x.textAlign = 'center'; x.textBaseline = 'top';
      for (const o of boxes) if (o.full) {
        const w = x.measureText(o.i.pista).width / 2 + 4, b = [o.X - w, o.b[3] - 2, o.X + w, o.b[3] + 15];
        if (b[0] < 4 || b[2] > W - 4 || b[3] > H - 4 || boxes.some(c => c !== o && [c.b, c.l].some(q => q && q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1]))) continue;
        o.l = b; x.globalAlpha = o.i.a; x.lineWidth = 3; x.strokeStyle = C.sea; x.strokeText(o.i.pista, o.X, b[1]); x.fillStyle = C.text; x.fillText(o.i.pista, o.X, b[1]); x.globalAlpha = 1;
      }
    }
    return busy;
  }
  function frame(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1e3 || .016); last = now;
    if (fly) { fly.t = Math.min(1, fly.t + dt / fly.T); const e = fly.t < .5 ? 4 * fly.t ** 3 : 1 - (-2 * fly.t + 2) ** 3 / 2; cam = fly.f(fly.S * e); if (fly.t === 1) { cam = fly.to; fly = null; } }
    if (sel && (!fly || fly.t > .8)) selT += dt;
    if (draw(dt) || fly || (sel && selT < 2.2 && !still.matches)) wake();
  }
  function wake() { if (!raf && visible && W) { raf = requestAnimationFrame(frame); } }

  // ---- painel
  const thumb = g => {
    if (!g || !g.p) return '<svg viewBox="0 0 44 44" aria-hidden="true"></svg>';
    const k = 38 / Math.max(g.w, g.h), n = g.p.length / 2, step = Math.max(1, Math.floor(n / 90)); let d = '';
    for (let i = 0; i < n; i += step) d += `${d ? 'L' : 'M'}${((g.p[i * 2] - g.x) * k + 22).toFixed(1)} ${((g.p[i * 2 + 1] - g.y) * k + 22).toFixed(1)}`;
    return `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="${d}${g.open ? '' : 'Z'}"/></svg>`;
  };
  const country = c => { try { return new Intl.DisplayNames([h.lang], { type: 'region' }).of(c); } catch { return c; } };
  const label = m => METRICS[m] ? t.statsBar[METRICS[m]] : t.map.dnf;
  const ordered = () => [...list].sort((a, b) => b.v - a.v || b.stats.corridas - a.stats.corridas || a.pista.localeCompare(b.pista));

  function renderList() {
    const o = ordered(), some = o.filter(i => i.v);
    panel.innerHTML = `
      <div class="mapa-ordem"><label for="mapaMetrica">${h.esc(t.map.sizeBy)}</label>
        <select id="mapaMetrica">${Object.keys(METRICS).map(m => `<option value="${m}"${m === metric ? ' selected' : ''}>${h.esc(label(m))}</option>`).join('')}</select></div>
      <ul class="mapa-lista">${some.map(i => `<li><button type="button" data-pista="${h.esc(i.pista)}">${thumb(i.g)}<span><b>${h.esc(i.pista)}</b>${i.g && i.g.c ? h.esc(country(i.g.c)) : h.esc(t.map.noPlace)}</span><strong>${i.v}</strong></button></li>`).join('') || `<li class="mapa-vazio">${h.esc(t.tabs.noData)}</li>`}</ul>`;
    panel.querySelector('select').onchange = e => { metric = e.target.value; setValues(); renderList(); panel.querySelector('select').focus(); wake(); };
  }
  function renderDetail(focus) {
    const i = byName.get(sel), s = i.stats, g = i.g || {}, best = Math.min(...i.rows.map(r => parseInt(r['Final'], 10)).filter(n => n > 0)), nf = new Intl.NumberFormat(h.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const cells = [[t.statsBar.races, s.corridas], [t.statsBar.wins, s.vitorias], [t.statsBar.podiums, s.podios], [t.statsBar.poles, s.poles], [t.map.best, isFinite(best) ? best + t.map.ord(best) : '-']];
    const near = list.filter(o => o !== i && o.g && i.g && o.g.x !== undefined && Math.hypot(o.g.x - g.x, o.g.y - g.y) < 1e-4);
    panel.innerHTML = `
      <button type="button" class="mapa-volta" data-volta>${h.esc(t.map.all)}</button>
      <h3 tabindex="-1">${h.esc(sel)}</h3>
      <p class="mapa-onde">${g.c ? h.esc(country(g.c)) : h.esc(t.map.noPlace)}${g.km ? `, ${nf.format(g.km)} km` : ''}</p>
      ${g.c && !g.p ? `<p class="mapa-onde">${h.esc(t.map.noShape)}</p>` : ''}
      ${near.length ? `<p class="mapa-perto">${h.esc(t.map.also)} ${near.map(o => `<button type="button" data-pista="${h.esc(o.pista)}">${h.esc(o.pista)}</button>`).join(' ')}</p>` : ''}
      <dl class="mapa-numeros">${cells.map(([a, b]) => `<div><dd>${b}</dd><dt>${h.esc(a)}</dt></div>`).join('')}</dl>
      <div class="mapa-corridas">${h.races([...i.rows].reverse())}</div>
      <div class="mapa-passo"><button type="button" class="btn" data-passo="-1">${h.esc(t.map.prev)}</button><button type="button" class="btn" data-passo="1">${h.esc(t.map.next)}</button></div>`;
    panel.scrollTop = 0; if (focus) panel.querySelector('h3').focus({ preventScroll: true });
  }
  function renderRegions() {
    regionsEl.innerHTML = REGIONS.map(([id, cs]) => { const n = cs ? list.filter(i => i.g && cs.includes(i.g.c)).length : 1; return n ? `<button type="button" data-regiao="${id}" aria-pressed="${!sel && region === id}">${h.esc(t.map.regions[id])}</button>` : ''; }).join('');
  }
  function setValues() { list.forEach(i => { i.v = i.stats[metric] || 0; }); }
  function open(name, focus) {
    if (!byName.has(name)) return; sel = name; selT = 0; touched = true; hover = null; tip.hidden = true;
    renderDetail(focus); renderRegions(); const g = byName.get(name).g;
    if (g && g.x !== undefined) flyTo(g.p ? fit([g], Math.min(W, H) * .15) : { x: g.x, y: g.y, k: 3e4 });
    if (matchMedia('(max-width:900px)').matches) stage.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
    wake();
  }
  function goRegion(id) {
    const was = sel; sel = null; region = id; const cs = REGIONS.find(r => r[0] === id)[1];
    if (was) renderList(); renderRegions();
    flyTo(cs ? fit(list.map(i => i.g).filter(g => g && cs.includes(g.c)), W < 600 ? 44 : 74) : homeCam());
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.pista) open(d.pista, true);
    else if (d.regiao) { goRegion(d.regiao); regionsEl.querySelector(`[data-regiao="${d.regiao}"]`).focus(); }
    else if ('volta' in d) { const n = sel; goRegion(region); const back = [...panel.querySelectorAll('[data-pista]')].find(p => p.dataset.pista === n); if (back) { back.focus({ preventScroll: true }); panel.scrollTop = back.offsetTop - 120; } }
    else if (d.passo) { const o = ordered().filter(i => i.v), k = o.findIndex(i => i.pista === sel); open(o[(k + +d.passo + o.length) % o.length].pista); panel.querySelector(`[data-passo="${d.passo}"]`).focus({ preventScroll: true }); }
    else if (d.zoom) { touched = true; flyTo({ ...cam, k: clampK(cam.k * (d.zoom > 0 ? 2.2 : 1 / 2.2)) }); }
  });

  // ---- mouse e toque: arrastar, pinça, Ctrl + rolagem; a rolagem comum continua sendo da página
  const clampK = k => Math.min(6e7, Math.max(W * .8, k)), pts = new Map(); let moved = 0, pinch = 0;
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function zoomAt(f, X, Y) { const k = clampK(cam.k * f), wx = cam.x + (X - W / 2) / cam.k, wy = cam.y + (Y - H / 2) / cam.k; cam = { x: wx - (X - W / 2) / k, y: wy - (Y - H / 2) / k, k }; fly = null; touched = true; wake(); }
  function hit(X, Y, slack) {
    let best = null, bd = slack; for (const o of boxes) { if (o.me) continue; const dx = Math.max(o.b[0] - X, 0, X - o.b[2]), dy = Math.max(o.b[1] - Y, 0, Y - o.b[3]), d = Math.hypot(dx, dy) + (o.full ? Math.hypot(o.X - X, o.Y - Y) * .02 : 0); if (d < bd) { bd = d; best = o; } } return best;
  }
  cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, at(e)); cv.setPointerCapture(e.pointerId); moved = 0; pinch = 0; });
  cv.addEventListener('pointermove', e => {
    const p = at(e), q = pts.get(e.pointerId);
    if (!q) { const o = hit(...p, 10), n = o && o.i.pista; cv.style.cursor = n ? 'pointer' : ''; if (n !== hover) { hover = n; wake(); } tip.hidden = !n; if (n) { tip.textContent = `${n}: ${o.i.v} ${label(metric).toLowerCase()}`; tip.style.transform = `translate(${Math.min(W - 230, Math.max(8, p[0] + 14))}px,${Math.max(8, p[1] - 42)}px)`; } return; }
    const dx = p[0] - q[0], dy = p[1] - q[1]; moved += Math.hypot(dx, dy); pts.set(e.pointerId, p);
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; }
    if (moved > 5) { tip.hidden = true; fly = null; touched = true; const n = pts.size; cam.x = Math.min(1, Math.max(0, cam.x - dx / cam.k / n)); cam.y = Math.min(.85, Math.max(.12, cam.y - dy / cam.k / n)); wake(); }
  });
  const up = e => {
    const had = pts.delete(e.pointerId); pinch = 0; if (!had || e.type !== 'pointerup' || moved > 5 || pts.size) return;
    const [X, Y] = at(e), o = hit(X, Y, e.pointerType === 'mouse' ? 10 : 22); if (!o) return;
    // vários pontos embolados: aproxima antes de escolher
    const R = 20, crowd = o.full ? [] : boxes.filter(c => !c.me && Math.hypot(c.X - o.X, c.Y - o.Y) < R).map(c => c.i.g), f = crowd.length > 1 && fit(crowd, Math.min(W, H) * .25);
    if (f && f.k < 4e6 && f.k > cam.k * 1.3) { touched = true; if (sel) { sel = null; renderList(); renderRegions(); } flyTo(f); } else open(o.i.pista);
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', () => { hover = null; tip.hidden = true; wake(); });
  cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoomAt(Math.exp(-e.deltaY * .01), ...at(e)); }, { passive: false });
  cv.addEventListener('dblclick', e => { const [X, Y] = at(e); if (!hit(X, Y, 10)) { const k = clampK(cam.k * 2.5), wx = cam.x + (X - W / 2) / cam.k, wy = cam.y + (Y - H / 2) / cam.k; touched = true; flyTo({ x: wx, y: wy, k }); } });

  new ResizeObserver(() => {
    const r = stage.getBoundingClientRect(), old = W; if (!r.width) return; W = r.width; H = r.height; const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    const g = sel && byName.get(sel).g; if (g && g.p) cam = fit([g], Math.min(W, H) * .15); else if (!touched && list.length) cam = homeCam(); else if (old) cam.k *= W / old; if (visible) { cancelAnimationFrame(raf); raf = 0; draw(.016); wake(); }
  }).observe(stage);
  new IntersectionObserver(es => { visible = es.at(-1).isIntersecting; if (visible) wake(); else { cancelAnimationFrame(raf); raf = 0; } }).observe(stage);
  document.fonts?.ready.then(wake);

  return {
    render(circuits, texts, helpers) {
      t = texts; h = helpers;
      return ready.then(() => {
        const old = byName; list = circuits.map(c => ({ ...c, g: geo[c.pista], a: old.get(c.pista)?.a ?? 0, v: 0 })); byName = new Map(list.map(i => [i.pista, i])); setValues();
        const cs = new Set(list.map(i => i.g && i.g.c).filter(Boolean)).size;
        root.querySelector('.mapa-intro').textContent = t.map.intro(list.length, cs);
        if (sel && !byName.has(sel)) sel = null;
        if (sel) renderDetail(); else renderList(); renderRegions();
        cv.setAttribute('aria-label', t.map.canvas);
        root.querySelectorAll('[data-zoom]').forEach(b => b.setAttribute('aria-label', b.dataset.zoom > 0 ? t.map.zoomIn : t.map.zoomOut));
        if (!touched && W) cam = homeCam(); wake();
      });
    }
  };
})();
