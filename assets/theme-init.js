// Sincrono nel <head>: applica tema e lingua salvati prima del primo render.
(function () {
  var root = document.documentElement;
  var saved = null;
  var savedLang = null;
  try { saved = localStorage.getItem('llmwiki_theme'); } catch (e) {}
  try { savedLang = localStorage.getItem('llmwiki_lang'); } catch (e) {}
  if (saved !== 'dark' && saved !== 'light') {
    saved = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  root.dataset.theme = saved;
  if (savedLang === 'en' || savedLang === 'it') {
    root.lang = savedLang;
  }
  root.classList.add('js');
})();
