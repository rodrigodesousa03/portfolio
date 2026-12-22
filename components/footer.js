(function () {
  var cfg = window.siteConfig || {};
  var basePath = cfg.basePath || '';

  var placeholder = document.getElementById('footer-placeholder');
  if (!placeholder) return;

  placeholder.outerHTML = '<footer class="footer">'
    + '<div class="footer-content">'
    + '<a href="' + basePath + 'index.html" class="logo" aria-label="Rodrigo de Sousa">RdS</a>'
    + '<p>&copy; <span id="year"></span> Rodrigo de Sousa</p>'
    + '<p data-i18n="footer.place">Barueri, S&atilde;o Paulo, Brasil</p>'
    + '</div>'
    + '</footer>';
})();
