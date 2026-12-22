(function () {
  var cfg = window.siteConfig || {};
  var basePath = cfg.basePath || '';

  var placeholder = document.getElementById('footer-placeholder');
  if (!placeholder) return;

  placeholder.outerHTML = '<footer class="footer">'
    + '<div class="footer-content">'
    + '<a href="' + basePath + 'index.html" class="logo">RdS</a>'
    + '<p class="footer-copy">&copy; <span id="year"></span> Rodrigo de Sousa</p>'
    + '<p class="footer-location">Barueri, S&atilde;o Paulo, Brasil</p>'
    + '</div>'
    + '</footer>';
})();
