// LLM Wiki & LSC — JS condiviso (progressive enhancement).
// Ordine di init: tab → nav → contatori → reveal → lightbox → lingua → tema.
(function () {
  var PREFIX = 'llmwiki';
  var root = document.documentElement;
  var D = window.DICT || { it: {}, en: {} };

  function t(key) {
    var lang = root.lang === 'en' ? 'en' : 'it';
    return (D[lang] && D[lang][key]) || (D.it && D.it[key]) || key;
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
      var btns = wrap.querySelectorAll('.tab-btn');
      var panels = wrap.querySelectorAll('.tab-panel');
      function activate(name) {
        btns.forEach(function (b) {
          var active = b.getAttribute('data-tab') === name;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-tab') === name); });
      }
      btns.forEach(function (b, i) {
        b.addEventListener('click', function () { activate(b.getAttribute('data-tab')); });
        b.addEventListener('keydown', function (e) {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
          btns[n].focus();
          activate(btns[n].getAttribute('data-tab'));
        });
      });
    });
  }

  function initNav() {
    var header = document.getElementById('site-header');
    var btn = document.getElementById('menuToggle');
    var links = document.getElementById('navLinks');
    var label = btn && btn.querySelector('.menu-label');

    function setMenu(open, focusButton) {
      if (!btn || !links) return;
      links.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
      var path = btn.querySelector('path');
      if (path) path.setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
      if (label) label.textContent = t('nav.menu');
      if (!open && focusButton !== false) btn.focus({ preventScroll: true });
    }

    if (btn && links) {
      btn.hidden = false;
      btn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
      links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false, false); }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && links.classList.contains('open')) setMenu(false); });
      document.addEventListener('click', function (e) { if (links.classList.contains('open') && header && !header.contains(e.target)) setMenu(false); });
      window.addEventListener('resize', function () { if (innerWidth >= 981 && links.classList.contains('open')) setMenu(false, false); });
    }

    var langBtn = document.getElementById('langBtn');
    if (langBtn) {
      langBtn.hidden = false;
      langBtn.addEventListener('click', function () { setLang(root.lang === 'it' ? 'en' : 'it'); });
    }
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.hidden = false;
      themeBtn.addEventListener('click', function () {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(PREFIX + '_theme', root.dataset.theme); } catch (e) {}
        applyTheme();
        root.dispatchEvent(new CustomEvent(PREFIX + ':themechange', { detail: { theme: root.dataset.theme } }));
      });
    }
  }

  function setLang(lang, dispatch) {
    root.lang = lang;
    try { localStorage.setItem(PREFIX + '_lang', lang); } catch (e) {}
    applyLang();
    if (dispatch !== false) root.dispatchEvent(new CustomEvent(PREFIX + ':languagechange', { detail: { lang: lang } }));
  }

  function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    var titleEl = document.querySelector('[data-i18n-title]');
    if (titleEl) document.title = t(titleEl.getAttribute('data-i18n-title'));
    var descEl = document.querySelector('meta[name="description"]');
    var descKey = descEl && descEl.getAttribute('data-i18n-description');
    if (descEl && descKey) descEl.setAttribute('content', t(descKey));
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var i = pair.indexOf(':');
        if (i < 0) return;
        el.setAttribute(pair.slice(0, i).trim(), t(pair.slice(i + 1).trim()));
      });
    });
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (ogTitle) ogTitle.setAttribute('content', document.title);
    if (ogDesc && descEl) ogDesc.setAttribute('content', descEl.getAttribute('content'));
    if (twTitle) twTitle.setAttribute('content', document.title);
    if (twDesc && descEl) twDesc.setAttribute('content', descEl.getAttribute('content'));
    document.querySelectorAll('.lang-btn [data-lang-code]').forEach(function (el) {
      el.classList.toggle('is-current', el.getAttribute('data-lang-code') === root.lang);
    });
    var menuLabel = document.querySelector('#menuToggle .menu-label');
    if (menuLabel) menuLabel.textContent = t('nav.menu');
    applyTheme();
  }

  function applyTheme() {
    var theme = root.dataset.theme === 'light' ? 'light' : 'dark';
    var btn = document.getElementById('themeBtn');
    if (!btn) return;
    btn.dataset.theme = theme;
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    var text = btn.querySelector('.theme-text');
    if (text) text.textContent = t(theme === 'dark' ? 'theme.dark' : 'theme.light');
  }

  function initCounters() {
    var els = document.querySelectorAll('[data-stat]');
    if (!els.length) return;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run(el) {
      var target = parseInt((el.getAttribute('data-count') || el.textContent).replace(/[^0-9]/g, ''), 10);
      if (isNaN(target)) return;
      if (reduce) { el.textContent = target; return; }
      var start = performance.now(), dur = 900;
      function step(now) {
        var p = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else el.textContent = target;
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    });
    els.forEach(function (el) { io.observe(el); });
  }

  function initReveals() {
    var els = document.querySelectorAll('.reveal, .reveal-stagger');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    });
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pending'); io.observe(el); }
      else el.classList.add('visible');
    });
  }

  function initLightbox() {
    var images = Array.prototype.slice.call(document.querySelectorAll('.is-zoomable'));
    if (!images.length) return;
    var lb = document.getElementById('lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'lightbox';
      lb.className = 'lightbox';
      lb.hidden = true;
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.setAttribute('aria-label', t('lightbox.dialog'));
      lb.innerHTML = '<button class="lightbox-close" type="button" aria-label="×">×</button>' +
        '<div class="lightbox-backdrop"></div>' +
        '<img class="lightbox-image" alt="" tabindex="0">' +
        '<p class="lightbox-caption"></p>';
      document.body.appendChild(lb);
    }
    var img = lb.querySelector('.lightbox-image');
    var cap = lb.querySelector('.lightbox-caption');
    var closeBtn = lb.querySelector('.lightbox-close');
    closeBtn.setAttribute('aria-label', t('lightbox.close'));
    var backdrop = lb.querySelector('.lightbox-backdrop');
    var current = 0;
    var lastFocus = null;

    function show(i) {
      current = (i + images.length) % images.length;
      var el = images[current];
      img.src = el.src;
      img.alt = el.alt || '';
      cap.textContent = el.alt || '';
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      lb.hidden = false;
      document.body.classList.add('lightbox-open');
      closeBtn.focus();
    }
    function close() {
      lb.hidden = true;
      document.body.classList.remove('lightbox-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function nav(dir) { show(current + dir); }

    images.forEach(function (el, i) {
      el.addEventListener('click', function () { open(i); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') nav(1);
      else if (e.key === 'ArrowLeft') nav(-1);
      else if (e.key === 'Tab') {
        var focusables = [closeBtn, img];
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden || e.key !== 'Escape') return;
      e.preventDefault();
      close();
    });
  }

  function init() {
    initTabs();
    initNav();
    initCounters();
    initReveals();
    initLightbox();
    setLang(root.lang === 'en' ? 'en' : 'it', false);
    applyTheme();
  }

  window.LLMWiki = {
    language: function () { return root.lang; },
    theme: function () { return root.dataset.theme; },
    page: function () { return location.pathname; },
    toggleLanguage: function () { setLang(root.lang === 'it' ? 'en' : 'it'); },
    toggleTheme: function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(PREFIX + '_theme', root.dataset.theme); } catch (e) {}
      applyTheme();
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
