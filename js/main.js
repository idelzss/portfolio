// Спільне для всіх сторінок: мова, поява блоків, контакти, шапка
(function () {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Тексти проєктів з data.js додаємо в словник під ключами виду "skillkit.subtitle"
  window.PROJECTS.forEach((project) => {
    ['uk', 'en'].forEach((lang, index) => {
      const dictionary = window.I18N[lang];
      const add = (key, pair) => { dictionary[`${project.id}.${key}`] = pair[index]; };
      ['subtitle', 'summary', 'about', 'goal'].forEach((field) => add(field, project[field]));
      project.features.forEach((pair, n) => add(`feature${n}`, pair));
      project.needs.forEach((pair, n) => add(`need${n}`, pair));
      project.groups.forEach(([label], n) => add(`group${n}`, label));
      project.how.forEach(([title, step], n) => { add(`how${n}`, title); add(`how${n}.text`, step); });
    });
  });

  // Мова: з адреси, потім збережена, інакше українська
  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'uk' || fromUrl === 'en') return fromUrl;
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'uk' || saved === 'en') return saved;
    } catch (error) {
      // сховище може бути заборонене в приватному режимі
    }
    return 'uk';
  }
  function saveLang(lang) {
    try { localStorage.setItem('lang', lang); } catch (error) { /* без сховища теж працює */ }
  }

  const switcher = document.querySelector('.lang');
  let current = detectLang();
  saveLang(current);

  // Текст елемента за ключем; невідомий ключ не чіпаємо
  function translate(element) {
    const text = window.I18N[current][element.dataset.i18n];
    if (text !== undefined) element.textContent = text;
  }
  function applyLang(lang) {
    current = lang;
    root.lang = lang;
    switcher.dataset.active = lang;
    switcher.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    document.querySelectorAll('[data-i18n]').forEach(translate);
    const page = root.dataset.page;
    document.title = page ? `${page} — Artem` : window.I18N[lang]['meta.title'];
  }

  switcher.addEventListener('click', (event) => {
    const lang = event.target.dataset.lang;
    if (!lang || lang === current) return;
    switcher.dataset.active = lang;
    saveLang(lang);
    // тексти гаснуть, міняються і проявляються
    root.classList.add('switching');
    setTimeout(() => {
      applyLang(lang);
      root.classList.remove('switching');
    }, calm ? 0 : 190);
  });

  // Блоки з'являються, коли до них доходиш; сусідні — по черзі
  function reveal(elements) {
    if (calm || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.remove('reveal'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const delay = order++ * 90;
        element.style.setProperty('--delay', `${delay}ms`);
        element.classList.add('in');
        observer.unobserve(element);
        // після появи прибираємо службові класи, щоб не заважали наведенню
        setTimeout(() => element.classList.remove('reveal', 'in'), delay + 1300);
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
  }

  // Контакти: активуються, щойно їх впишуть у data.js
  const contacts = window.CONTACTS;
  document.querySelectorAll('[data-contact="telegram"]').forEach((element) => {
    if (!contacts.telegram) { element.classList.add('is-soon'); return; }
    element.href = `https://t.me/${contacts.telegram}`;
    element.target = '_blank';
    element.rel = 'noopener';
  });
  document.querySelectorAll('[data-contact="email"]').forEach((element) => {
    if (!contacts.email) {
      element.classList.add('is-soon');
      if (element.tagName === 'BUTTON') element.disabled = true;
      return;
    }
    // клік копіює адресу; якщо буфер недоступний, відкриваємо поштову програму
    element.setAttribute('role', 'button');
    element.tabIndex = 0;
    const fallback = () => { location.href = `mailto:${contacts.email}`; };
    const done = () => {
      element.textContent = window.I18N[current]['contact.copied'];
      setTimeout(() => translate(element), 1800);
    };
    const copy = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(contacts.email).then(done, fallback);
      else fallback();
    };
    element.addEventListener('click', copy);
    element.addEventListener('keydown', (event) => { if (event.key === 'Enter' && element.tagName !== 'BUTTON') copy(); });
  });
  if (contacts.telegram || contacts.email) {
    document.querySelectorAll('[data-i18n="contact.soon"]').forEach((element) => { element.dataset.i18n = 'contact.ready'; });
  }

  // Тонка лінія під шапкою після прокрутки
  const header = document.querySelector('header');
  const markHeader = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', markHeader, { passive: true });
  markHeader();

  window.SITE = { applyLang: () => applyLang(current), reveal, calm };
})();
