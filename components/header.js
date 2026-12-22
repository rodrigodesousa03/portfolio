// =============================================
// IDIOMA (todas as páginas), CABEÇALHO E MENU (currículo e piloto; a home tem os seus)
// =============================================

// Idioma: ?lang=en no endereço tem prioridade (serve para enviar o link em inglês),
// depois a última escolha do visitante, depois português.
window.SiteLang = (function () {
  function valid(v) { return v === 'pt' || v === 'en' ? v : null; }
  function read() { try { return valid(localStorage.getItem('lang')); } catch (e) { return null; } }
  var stored = true;
  function save(v) { try { localStorage.setItem('lang', v); } catch (e) { stored = false; } }

  var fromUrl = valid(new URLSearchParams(location.search).get('lang'));
  var current = fromUrl || read() || 'pt';
  if (fromUrl) save(fromUrl);

  return {
    get: function () { return current; },
    toggle: function () {
      current = current === 'pt' ? 'en' : 'pt';
      save(current);
      if (new URLSearchParams(location.search).has('lang')) {
        var url = new URL(location.href);
        url.searchParams.set('lang', current);
        history.replaceState(null, '', url);
      }
      return current;
    },
    // Partes que não dependem dos textos de cada página
    apply: function () {
      var pt = current === 'pt';
      document.documentElement.lang = pt ? 'pt-BR' : 'en';
      document.getElementById('lang-toggle').setAttribute('aria-label', pt ? 'PT EN, mudar para inglês' : 'PT EN, switch to Portuguese');
      // Sem armazenamento, o idioma segue nos links entre as páginas
      if (!stored) {
        document.querySelectorAll('a[href*="index.html"], a[href=""]').forEach(function (a) {
          var url = new URL(a.href);
          url.searchParams.set('lang', current);
          a.href = url.href;
        });
      }
      document.querySelector('.skip').textContent = pt ? 'Pular para o conteúdo' : 'Skip to content';
    }
  };
})();

(function () {
  var cfg = window.siteConfig || {};
  var basePath = cfg.basePath || '';
  var active = cfg.active || '';
  var home = basePath + 'index.html';

  function li(href, key, text, isActive) {
    return '<li><a href="' + href + '" data-i18n="' + key + '"' + (isActive ? ' class="active" aria-current="page"' : '') + '>' + text + '</a></li>';
  }

  var placeholder = document.getElementById('header-placeholder');
  if (!placeholder) return;

  placeholder.outerHTML = '<a class="skip" href="#conteudo">Pular para o conteúdo</a>'
    + '<header class="navbar" id="navbar">'
    + '<nav class="nav-container">'
    + '<a href="' + home + '" class="logo">Rodrigo de Sousa</a>'
    + '<button type="button" class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false" aria-controls="nav-links">'
    + '<span></span><span></span><span></span>'
    + '</button>'
    + '<ul class="nav-links" id="nav-links">'
    + li(home + '#carreira', 'nav.career', 'Carreira')
    + li(home + '#projetos', 'nav.projects', 'Projetos')
    + li(home + '#tecnologias', 'nav.tech', 'Tecnologias')
    + li(home + '#contato', 'nav.contact', 'Contato')
    + li(basePath + 'driver/index.html', 'nav.driver', 'Piloto', active === 'driver')
    + li(basePath + 'curriculo/index.html', 'nav.cv', 'Currículo', active === 'cv')
    + '</ul>'
    + '<button type="button" class="lang-toggle" id="lang-toggle">'
    + '<span class="lang-pt">PT</span><span class="lang-en">EN</span>'
    + '</button>'
    + '</nav>'
    + '</header>';

  // ---- Menu no celular ----
  var button = document.getElementById('hamburger');
  var links = document.getElementById('nav-links');
  var navbar = document.getElementById('navbar');

  function setMenu(open) {
    button.classList.toggle('open', open);
    links.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    // O conteúdo atrás do menu sai do alcance do teclado
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== navbar && el.tagName !== 'SCRIPT') el.inert = open;
    });
  }

  button.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  navbar.addEventListener('click', function (e) { if (e.target.closest('a') && links.classList.contains('open')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); button.focus(); }
  });
  window.matchMedia('(min-width: 1001px)').addEventListener('change', function () { if (links.classList.contains('open')) setMenu(false); });
})();
