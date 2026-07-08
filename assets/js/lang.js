/* Language toggle for legal pages: shows .lang-en or .lang-pt blocks. */
(function () {
  function setLang(lang) {
    document.body.classList.toggle('pt', lang === 'pt');
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    try { localStorage.setItem('bjbank-lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  var saved = null;
  try { saved = localStorage.getItem('bjbank-lang'); } catch (e) {}
  setLang(saved === 'pt' ? 'pt' : 'en');
})();
