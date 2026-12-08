// Наповнює project.html за адресою виду ?p=skillkit
(function () {
  const projects = window.PROJECTS;
  const id = new URLSearchParams(location.search).get('p');
  const index = projects.findIndex((project) => project.id === id);
  const target = document.getElementById('project');

  if (index < 0) {
    target.innerHTML = '<div class="project__head"><h1 data-i18n="missing"></h1></div>';
  } else {
    const project = projects[index];
    const previous = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    document.documentElement.dataset.page = project.name;

    const key = (name) => `data-i18n="${project.id}.${name}"`;
    const bar = (name) => `<div class="bar" aria-hidden="true"><i></i><i></i><i></i><span translate="no">${name}</span></div>`;
    const source = project.repo
      ? `<a class="button" href="https://github.com/idelzss/${project.repo}" target="_blank" rel="noopener" data-i18n="open"></a>`
      : '<span class="button button--quiet is-soon" data-i18n="closed"></span>';
    // поки скріншотів немає, показуємо два порожні вікна
    const shots = project.shots && project.shots.length
      ? project.shots.map((src, n) => `<a class="zoom" href="${(project.full && project.full[n]) || src}"><img src="${src}" alt="${project.name} ${n + 1}" width="1280" height="720" loading="lazy" decoding="async"></a>`)
      : ['<span data-i18n="shot"></span>', '<span data-i18n="shot"></span>'];
    // шість розділів сторінки: номер, підпис, заголовок, вміст
    const sections = [
      ['shots', `<div class="gallery">${shots.map((shot, n) => `<figure class="frame">${bar(`screen-${n + 1}.png`)}<div class="shot">${shot}</div>${project.shots && project.shots.length ? `<a class="zoom hint" href="${(project.full && project.full[n]) || project.shots[n]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg><span data-i18n="view"></span></a>` : ''}</figure>`).join('')}</div>`],
      ['about', `<p class="lead" ${key('about')}></p>
        <div class="goal"><b data-i18n="goal"></b><p class="muted" ${key('goal')}></p></div>`],
      ['how', `<ol class="steps">${project.how.map((_, n) => `<li><b ${key(`how${n}`)}></b><p class="muted" ${key(`how${n}.text`)}></p></li>`).join('')}</ol>`],
      ['features', `<ul class="features">${project.features.map((_, n) => `<li ${key(`feature${n}`)}></li>`).join('')}</ul>`],
      ['stack', `<div class="groups">${project.groups.map(([, tags], n) => `<div><b ${key(`group${n}`)}></b><ul class="tags">${tags.map((tag) => `<li>${tag}</li>`).join('')}</ul></div>`).join('')}</div>`],
      ['setup', `${project.commands ? `<div class="frame terminal">${bar('terminal')}<pre translate="no"><code>${project.commands.map((line) => `<span>${line}</span>`).join('')}</code></pre></div>` : '<p class="lead" data-i18n="closedNote"></p>'}
        <h3 data-i18n="needs"></h3>
        <ul class="features">${project.needs.map((_, n) => `<li ${key(`need${n}`)}></li>`).join('')}</ul>
        <div class="actions">${project.repo ? source : '<a class="button" href="#contact" data-i18n="discuss"></a>'}</div>`]
    ];

    // тонка велика стрілка всередині картки переходу
    const arrow = (shape) => `<svg viewBox="0 0 28 80" aria-hidden="true"><path d="${shape}"/></svg>`;

    target.innerHTML = `
      <div class="project__head">
        <p class="kind">${project.kind}${project.wip ? ' · <span data-i18n="wip"></span>' : ''}</p>
        <h1 translate="no">${project.name}</h1>
        <p class="subtitle" data-i18n="${project.id}.subtitle"></p>
        <div class="actions">${source}</div>
      </div>
      ${sections.map(([id, content], n) => `
        <section class="part reveal">
          <div class="part__head"><p class="kind">0${n + 1} · <span data-i18n="s.${id}"></span></p><h2 data-i18n="h.${id}"></h2></div>
          <div class="part__body">${content}</div>
        </section>`).join('')}
      <nav class="pager reveal">
        <a href="project.html?p=${previous.id}">${arrow('M24 2 4 40l20 38')}<span data-i18n="prev"></span><b translate="no">${previous.name}</b></a>
        <a href="project.html?p=${next.id}">${arrow('M4 2l20 38L4 78')}<span data-i18n="next"></span><b translate="no">${next.name}</b></a>
      </nav>`;
  }

  // Перегляд скріна на весь екран: клік наближає, ще клік повертає; без <dialog> посилання просто відкриє файл
  const viewer = document.createElement('dialog');
  if (viewer.showModal) {
    viewer.className = 'viewer';
    viewer.innerHTML = '<div class="viewer__area"><img alt=""></div><button type="button" class="to-top viewer__close">✕</button>';
    document.body.appendChild(viewer);
    const area = viewer.firstChild;
    const picture = area.firstChild;
    const close = viewer.lastChild;
    let drag = null;
    let moved = false;

    target.addEventListener('click', (event) => {
      const link = event.target.closest('.zoom');
      if (!link || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      picture.src = link.href;
      picture.alt = link.closest('.frame').querySelector('img').alt;
      close.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close' : 'Закрити');
      viewer.classList.remove('zoomed');
      viewer.showModal();
    });

    // наближаємо до тієї точки, на яку натиснули
    area.addEventListener('click', (event) => {
      if (moved) return;
      if (event.target !== picture) { viewer.close(); return; }
      const box = picture.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      if (viewer.classList.toggle('zoomed')) {
        area.scrollLeft = picture.offsetWidth * x - area.clientWidth / 2;
        area.scrollTop = picture.offsetHeight * y - area.clientHeight / 2;
      }
    });

    // мишею наближений скрін можна тягнути; на телефоні працює звичайна прокрутка
    area.addEventListener('pointerdown', (event) => {
      moved = false;
      if (event.pointerType !== 'mouse') return;
      drag = { x: event.clientX + area.scrollLeft, y: event.clientY + area.scrollTop, startX: event.clientX, startY: event.clientY };
    });
    addEventListener('pointermove', (event) => {
      if (!drag) return;
      if (Math.abs(event.clientX - drag.startX) + Math.abs(event.clientY - drag.startY) > 5) moved = true;
      area.scrollLeft = drag.x - event.clientX;
      area.scrollTop = drag.y - event.clientY;
    });
    addEventListener('pointerup', () => { drag = null; });
    close.addEventListener('click', () => viewer.close());
  }

  window.SITE.applyLang();
  window.SITE.reveal(document.querySelectorAll('.reveal'));
})();
