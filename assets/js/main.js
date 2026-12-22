/* Language, theme, menu and navigation state. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var TR = window.I18N_TR || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { /* storage blocked: the choice lasts for this visit only */ }
    return null;
  }

  /* English strings are read from the markup once; these have no element of their own. */
  var metaDesc = document.querySelector('meta[name="description"]');
  var EN = {
    docTitle: document.title, docDesc: metaDesc.content,
    menuClose: 'Close menu', themeDark: 'Switch to dark theme', themeLight: 'Switch to light theme',
    raceRunning: 'Requests are queueing on the row lock…',
    raceDoneGuard: '5 requests succeeded and 15 were refused. Stock is 0.',
    raceDoneNaive: 'All 20 requests succeeded. Stock is −15: fifteen units sold that never existed.',
    smStart: 'Shipment created. Try any status.',
    smOk: '201 Created. Status and history row written together.',
    smNo: '409 Conflict. {a} cannot move to {b}.',
    smEnd: '201 Created. This is a final status, nothing leaves it.',
    spLeak: 'Leak: all three test photos show lesions the model saw in training.',
    spClean: 'Clean: no lesion appears on both sides.'
  };
  var texts = $$('[data-i18n]');
  var attrs = $$('[data-i18n-attr]').map(function (el) {
    var p = el.getAttribute('data-i18n-attr').split(':');
    return { el: el, attr: p[0], key: p[1] };
  });
  texts.forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });
  attrs.forEach(function (a) { EN[a.key] = a.el.getAttribute(a.attr); });

  var lang = 'en';
  function t(key) { return (lang === 'tr' && TR[key]) || EN[key]; }

  function setLang(next) {
    lang = next;
    root.lang = lang;
    texts.forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    attrs.forEach(function (a) { a.el.setAttribute(a.attr, t(a.key)); });
    document.title = t('docTitle');
    metaDesc.content = t('docDesc');
    $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    syncTheme();
    syncMenu();
    document.dispatchEvent(new Event('langchange'));
  }

  /* Theme */
  var themeBtn = document.querySelector('.theme-toggle');
  var darkMq = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() { return root.dataset.theme ? root.dataset.theme === 'dark' : darkMq.matches; }
  function syncTheme() {
    root.classList.toggle('is-dark', isDark());
    themeBtn.setAttribute('aria-label', t(isDark() ? 'themeLight' : 'themeDark'));
  }
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    store('theme', root.dataset.theme);
    syncTheme();
  });
  darkMq.addEventListener('change', syncTheme);

  /* Mobile menu */
  var menuBtn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  function menuOpen() { return menuBtn.getAttribute('aria-expanded') === 'true'; }
  function syncMenu() { menuBtn.setAttribute('aria-label', t(menuOpen() ? 'menuClose' : 'menuLabel')); }
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    syncMenu();
  }
  menuBtn.addEventListener('click', function () { setMenu(!menuOpen()); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) { if (menuOpen() && !e.target.closest('.site-header')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen()) { setMenu(false); menuBtn.focus(); }
  });

  /* Mark the section being read in the navigation */
  var links = $$('.site-nav a');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var link = links.filter(function (a) { return a.hash === '#' + en.target.id; })[0];
      if (!link) return;
      if (en.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  $$('main > section').forEach(function (s) { spy.observe(s); });

  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang === lang) return;
      store('lang', b.dataset.lang);
      setLang(b.dataset.lang);
    });
  });

  window.site = { t: t, calm: calm };
  setLang(store('lang') === 'tr' ? 'tr' : 'en');
})();
