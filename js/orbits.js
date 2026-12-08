// Орбіти на сторінці проєкту: одна орбіта = одна категорія стека
(function () {
  const id = new URLSearchParams(location.search).get('p');
  const project = window.PROJECTS.find((item) => item.id === id);
  if (!project) return;

  const main = document.querySelector('main');
  const head = main.querySelector('.project__head');
  const { calm } = window.SITE;
  // на слабкому пристрої та при «менше руху» система стоїть на місці
  const weak = Boolean(navigator.connection && navigator.connection.saveData)
    || navigator.deviceMemory <= 2
    || (matchMedia('(pointer: coarse)').matches && navigator.hardwareConcurrency <= 4);
  const still = calm || weak;
  const groups = project.groups.slice(0, 4);
  const total = groups.reduce((sum, [, tags]) => sum + tags.length, 0);
  let layer = null, watcher = null, cycle = 0;

  function build() {
    if (watcher) watcher.disconnect();
    clearInterval(cycle);
    if (layer) layer.remove();
    head.style.minHeight = '';

    // розміри та центр системи залежать від ширини екрана
    const width = main.clientWidth;
    const narrow = matchMedia('(max-width: 860px)').matches;
    const radii = groups.map((_, i) => 170 + i * 56);
    const outer = radii[radii.length - 1] + 70;
    const scale = Math.min(1, (narrow ? width - 24 : width * 0.46) / (outer * 2));
    const x = narrow ? width * 0.78 : Math.min(width - outer * scale - 10, width * 0.73);
    const y = narrow ? innerHeight * 0.2 : Math.max(270, innerHeight * 0.36);

    // кут задаємо і в transform, щоб без анімації супутники не злипались
    const rings = radii.map((r) => `<ellipse rx="${r}" ry="${r * 0.42}" transform="rotate(-12)"/>`).join('');
    const arms = groups.map(([, tags], ring) => tags.map((name, i) => {
      const turn = (i / tags.length + ring * 0.17) % 1;
      const time = 80 + ring * 34;
      const timing = `animation-duration:${time}s;animation-delay:${(-turn * time).toFixed(1)}s`;
      const angle = (turn * 360).toFixed(1);
      return `<div class="arm" data-ring="${ring}" style="${timing};transform:rotate(${angle}deg)">
        <div class="sat" style="transform:translateX(${radii[ring]}px)">
          <span style="${timing};transform:rotate(-${angle}deg) scaleY(2.381) rotate(12deg) scale(var(--back))"><i class="dot"></i>${narrow ? '' : `<b class="chip">${name}</b>`}</span>
        </div></div>`;
    }).join('')).join('');

    layer = document.createElement('div');
    layer.className = 'orbits';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `<div class="orbits__dust"></div>
      <div class="system${narrow ? ' faint' : ''}" translate="no" style="left:${x}px;top:${y}px;transform:scale(${scale});--back:${(1 / scale).toFixed(3)}">
        <svg class="rings">${rings}</svg><div class="planet"></div><div class="plane">${arms}</div>
      </div>`;
    main.prepend(layer);
    const system = layer.querySelector('.system');

    // великий стек: підписана одна орбіта за раз, категорію можна обрати
    let bottom = y + outer * scale * 0.55;
    if (total > 8 && !narrow) {
      layer.removeAttribute('aria-hidden');
      const legend = document.createElement('div');
      legend.className = 'filters orbits__legend';
      legend.style.cssText = `left:${x}px;top:${bottom}px`;
      legend.innerHTML = groups.map((_, i) => `<button type="button" data-ring="${i}"><span data-i18n="${project.id}.group${i}"></span></button>`).join('');
      layer.appendChild(legend);
      window.SITE.applyLang();

      let active = 0;
      const show = (index) => {
        active = index;
        system.querySelectorAll('.arm').forEach((arm) => arm.classList.toggle('quiet', Number(arm.dataset.ring) !== index));
        system.querySelectorAll('ellipse').forEach((ring, i) => ring.classList.toggle('lit', i === index));
        legend.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      };
      show(0);
      legend.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        clearInterval(cycle);
        show(Number(button.dataset.ring));
      });
      if (!still) cycle = setInterval(() => { if (!document.hidden && system.classList.contains('on')) show((active + 1) % groups.length); }, 3500);
      bottom += legend.offsetHeight;
    }
    // на широкому екрані перший розділ починається нижче за орбіти
    if (!narrow) head.style.minHeight = `${Math.round(bottom - head.offsetTop - head.offsetParent.offsetTop)}px`;

    // рух лише поки верх сторінки на екрані
    if (!still && 'IntersectionObserver' in window) {
      watcher = new IntersectionObserver(([entry]) => system.classList.toggle('on', entry.isIntersecting));
      watcher.observe(head);
    }
  }

  // перебудова лише при зміні ширини: на телефоні висота «стрибає»
  let pending = 0, lastWidth = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    clearTimeout(pending);
    pending = setTimeout(build, 200);
  });
  build();
})();
