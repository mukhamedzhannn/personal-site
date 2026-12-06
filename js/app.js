(() => {
  'use strict';

  const LANGS = ['kk', 'ru', 'en'];
  const FALLBACK = 'en';
  const STORAGE_KEY = 'site-lang';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const SITE = window.SITE || {};
  const I18N = window.I18N || {};
  let current = FALLBACK;

  /* ---------- helpers ---------- */
  const isPlaceholder = (v) => typeof v !== 'string' || v.trim() === '' || /\[FILL IN/i.test(v);

  // Only https:// URLs that are filled in are ever rendered.
  function safeUrl(value) {
    if (isPlaceholder(value)) return null;
    try {
      const u = new URL(value.trim());
      return u.protocol === 'https:' ? u.href : null;
    } catch (e) {
      return null;
    }
  }

  const store = {
    get() { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* storage blocked: ignore */ } }
  };

  function lookup(lang, key) {
    const find = (dict) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict);
    const val = find(I18N[lang]);
    if (val !== undefined) return val;
    console.warn('[i18n] missing key "' + key + '" for ' + lang);
    return find(I18N[FALLBACK]);
  }

  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v);
    });
    children.forEach((c) => node.appendChild(c));
    return node;
  }

  function fill(listId, items, build) {
    const list = document.getElementById(listId);
    if (!list) return;
    list.replaceChildren(...items.map(build));
  }

  /* ---------- language detection ---------- */
  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    const saved = store.get();
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || '').slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : FALLBACK;
  }

  /* ---------- keep the reader's place when text length changes ---------- */
  function captureAnchor() {
    const header = $('#site-header');
    const offset = window.matchMedia('(min-width: 56rem)').matches ? 0 : (header ? header.offsetHeight : 0);
    for (const section of $$('main section[id]')) {
      const r = section.getBoundingClientRect();
      if (r.bottom > offset + 8) return { section, top: r.top };
    }
    return null;
  }

  function restoreAnchor(anchor) {
    if (!anchor) return;
    const delta = anchor.section.getBoundingClientRect().top - anchor.top;
    if (Math.abs(delta) > 1) window.scrollBy({ top: delta, left: 0, behavior: 'instant' });
  }

  /* ---------- rendering ---------- */
  function renderStatic(lang) {
    $$('[data-i18n]').forEach((node) => {
      const v = lookup(lang, node.dataset.i18n);
      if (typeof v === 'string') node.textContent = v;
    });
    $$('[data-i18n-attr]').forEach((node) => {
      node.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        const v = lookup(lang, key);
        if (attr && typeof v === 'string') node.setAttribute(attr, v);
      });
    });
  }

  function renderLists(lang) {
    const t = (key) => lookup(lang, key);
    const entry = (item) => el('li', {}, [el('h3', { text: item.t }), el('p', { text: item.d })]);

    fill('subjects-list', t('subjects.items'), entry);

    fill('projects-list', t('projects.items'), (item, i) => {
      const li = entry(item);
      const url = safeUrl(SITE.projects && SITE.projects[i] && SITE.projects[i].url);
      if (url) {
        const a = el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, [
          document.createTextNode(t('projects.open') + ' '),
          el('span', { class: 'sr-only', text: t('a11y.external') })
        ]);
        li.appendChild(el('p', {}, [a]));
      }
      return li;
    });

    fill('skills-list', Array.isArray(SITE.skills) ? SITE.skills : [], (s) => el('li', { text: s }));
    fill('hobbies-list', t('hobbies.items'), (s) => el('li', { text: s }));
    fill('achievements-list', t('achievements.items'), (s) => el('li', { text: s }));
    fill('extra-list', t('extra.items'), (s) => el('li', { text: s }));

    const links = (SITE.links || [])
      .map((l) => ({ label: l.label, url: safeUrl(l.url) }))
      .filter((l) => l.url);
    fill('links-list', links, (l) =>
      el('li', {}, [
        el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, [
          document.createTextNode(l.label + ' '),
          el('span', { class: 'sr-only', text: t('a11y.external') })
        ])
      ])
    );
    $('#contact-empty').hidden = links.length > 0;

    const schoolRow = $('#school-row');
    const showSchool = !isPlaceholder(SITE.school);
    schoolRow.hidden = !showSchool;
    $('#school-value').textContent = showSchool ? SITE.school : '';
  }

  function renderMeta(lang) {
    document.documentElement.lang = lang;
    document.title = lookup(lang, 'meta.title');
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', lookup(lang, 'meta.description'));
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  function setLang(lang, { announce = true } = {}) {
    if (!LANGS.includes(lang) || !I18N[lang]) lang = FALLBACK;
    const anchor = captureAnchor();
    current = lang;
    renderMeta(lang);
    renderStatic(lang);
    renderLists(lang);
    restoreAnchor(anchor);

    store.set(lang);
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url); // keeps #hash
    } catch (e) { /* file:// or restricted context: ignore */ }

    if (announce) $('#live').textContent = lookup(lang, 'a11y.langChanged');
    if (/\[FILL IN/i.test(document.body.textContent)) {
      console.warn('[check] Unfilled [FILL IN ...] text is visible on the page.');
    }
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    const header = $('#site-header');
    const btn = $('#menu-btn');
    const setOpen = (open) => {
      header.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => setOpen(!header.classList.contains('open')));
    $('#site-nav').addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
  }

  /* ---------- highlight current section in nav ---------- */
  function initSectionObserver() {
    if (!('IntersectionObserver' in window)) return;
    const links = new Map($$('#site-nav a').map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const a = links.get(entry.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }

  /* ---------- start ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
    initMenu();
    setLang(pickLang(), { announce: false });
    initSectionObserver();
  });
})();
