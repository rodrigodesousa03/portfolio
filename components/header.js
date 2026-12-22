(function () {
  var cfg = window.siteConfig || {};
  var basePath = cfg.basePath || '';
  var page = cfg.page || 'portfolio';
  var active = cfg.active || '';

  function li(href, key, text, isActive) {
    return '<li><a href="' + href + '" data-i18n="' + key + '"' + (isActive ? ' class="active"' : '') + '>' + text + '</a></li>';
  }

  var home = page === 'portfolio' ? '' : (basePath + 'index.html');

  var logoHtml = '<a href="' + home + '#hero" class="logo">RdS</a>';
  var linksHtml = [
    li(home + '#carreira', 'nav.career',   'Carreira'),
    li(home + '#projetos', 'nav.projects', 'Projetos'),
    li(home + '#parceria', 'nav.partner',  'Parcerias'),
    li(basePath + 'driver/index.html', 'nav.driver', 'Piloto', active === 'driver'),
    li(basePath + 'curriculo/index.html', 'nav.cv', 'Currículo', active === 'cv'),
  ].join('');

  var placeholder = document.getElementById('header-placeholder');
  if (!placeholder) return;

  placeholder.outerHTML = '<nav class="navbar" id="navbar">'
    + '<div class="nav-container">'
    + logoHtml
    + '<ul class="nav-links" id="nav-links">' + linksHtml + '</ul>'
    + '<button class="lang-toggle" id="lang-toggle" aria-label="Toggle language" title="Switch language">'
    + '<span class="lang-pt">PT</span><span class="lang-en">EN</span>'
    + '</button>'
    + '<button class="hamburger" id="hamburger" aria-label="Menu">'
    + '<span></span><span></span><span></span>'
    + '</button>'
    + '</div>'
    + '</nav>';
})();
