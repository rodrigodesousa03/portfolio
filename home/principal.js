// menu, e carregamento do 3D só quando faz sentido (sem ele, fica a imagem parada da pista)
const head = document.querySelector('header'), hud = document.getElementById('hud'), secs = [...document.querySelectorAll('.et')], panels = [...document.querySelectorAll('.pa')];
const links = [...head.querySelectorAll('nav a[href^="#"]')];
// endereços da versão anterior do site
const old = { '#hero': 'topo', '#stack': 'tecnologias', '#parceria': 'contato', '#piloto': 'contato', '#race-hub': 'projetos', '#race-results': 'projetos', '#grip-racing': 'projetos' }[location.hash];
if (old) { history.replaceState(null, '', '#' + old); document.getElementById(old).scrollIntoView({ behavior: 'instant' }); }
// a barra do emprego atual acompanha o calendário
const now = new Date(), year = now.getFullYear() + now.getMonth() / 12, job = document.querySelector('.job');
job.style.setProperty('--hoje', year); job.parentElement.style.setProperty('--fim', Math.max(2027, Math.ceil(year + .01)));
const thin = navigator.connection?.saveData || (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2;
hud.hidden = true;
if (!thin) { const go = () => (self.requestIdleCallback || setTimeout)(() => import('./volta.js').then(m => { hud.hidden = false; m.start(); document.body.classList.add('tem3d'); }).catch(() => { hud.hidden = true; }), { timeout: 1500 }); document.readyState === 'complete' ? go() : addEventListener('load', go); }
function bar() {
  const over = panels.some(p => { const r = p.getBoundingClientRect(); return r.top < 74 && r.bottom > 0; }); head.classList.toggle('cheio', over || scrollY > 30);
  hud.inert = panels.some(p => { const r = p.getBoundingClientRect(); return r.top < innerHeight * .4 && r.bottom > innerHeight * .8; });
  const cur = secs.filter(s => s.getBoundingClientRect().top < innerHeight * .5).pop()?.id;
  links.forEach(a => a.hash === '#' + cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', bar, { passive: true }); bar();
const near = new IntersectionObserver(e => { if (e[0].isIntersecting) { near.disconnect(); import('./boxes.js'); } }, { rootMargin: '900px' }); near.observe(document.getElementById('cb'));
