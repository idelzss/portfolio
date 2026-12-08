// Головна: каталог, вікно з проєктами, шовк, лінія-комета та зоряне небо
(function () {
  const root = document.documentElement;
  const { calm } = window.SITE;
  const projects = window.PROJECTS;
  const find = (selector) => document.querySelector(selector);
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const ease = (value) => value * value * (3 - 2 * value);

  // Телефон і слабкий пристрій отримують полегшений варіант
  const phone = matchMedia('(max-width: 860px), (pointer: coarse)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const weak = saveData || navigator.deviceMemory <= 2 || (phone && navigator.hardwareConcurrency <= 4);
  if (weak) root.classList.add('lite');

  /* ---------- Каталог ---------- */
  const catalog = find('.catalog');
  catalog.innerHTML = projects.map((project, index) => {
    const page = `project.html?p=${project.id}`;
    const picture = project.image
      ? `<img src="${project.image}" alt="" width="1280" height="720" loading="lazy" decoding="async">`
      : '<span data-i18n="shot"></span>';
    const source = project.repo
      ? `<a href="https://github.com/idelzss/${project.repo}" target="_blank" rel="noopener" data-i18n="open"></a>`
      : '<span class="muted" data-i18n="closed"></span>';
    return `
      <article class="card reveal" data-platforms="${project.platforms.join(' ')}">
        <div class="bar" aria-hidden="true"><i></i><i></i><i></i><span translate="no">${project.file}</span></div>
        <a class="shot" href="${page}" tabindex="-1" aria-hidden="true">${picture}</a>
        <div class="card__body">
          <p class="card__meta"><span>${String(index + 1).padStart(2, '0')}</span><span>${project.kind}${project.wip ? ' · <span data-i18n="wip"></span>' : ''}</span></p>
          <h3 translate="no">${project.name}</h3>
          <p class="subtitle" data-i18n="${project.id}.subtitle"></p>
          <p class="muted" data-i18n="${project.id}.summary"></p>
          <ul class="tags">${project.stack.slice(0, 4).map((tag) => `<li>${tag}</li>`).join('')}</ul>
          <p class="card__foot"><a href="${page}"><span data-i18n="more"></span> →</a>${source}</p>
        </div>
      </article>`;
  }).join('');
  window.SITE.applyLang();

  // Фільтри за платформою з кількістю
  const filters = document.querySelectorAll('[data-filter]');
  const cards = catalog.querySelectorAll('.card');
  filters.forEach((button) => {
    const kind = button.dataset.filter;
    const amount = projects.filter((p) => kind === 'all' || p.platforms.includes(kind)).length;
    button.insertAdjacentHTML('beforeend', `<sup>${amount}</sup>`);
    button.addEventListener('click', () => {
      filters.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      cards.forEach((card) => {
        card.hidden = kind !== 'all' && !card.dataset.platforms.split(' ').includes(kind);
        card.classList.remove('reveal', 'in', 'pop');
      });
      void catalog.offsetWidth; // щоб анімація запустилась заново
      cards.forEach((card) => card.classList.add('pop'));
    });
  });

  // Світло на картці йде за курсором
  if (!phone && !calm) {
    catalog.addEventListener('pointermove', (event) => {
      const card = event.target.closest('.card');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', `${event.clientX - box.left}px`);
      card.style.setProperty('--y', `${event.clientY - box.top}px`);
    }, { passive: true });
  }

  /* ---------- Цифри ---------- */
  const counters = [
    [document.getElementById('count-projects'), projects.length],
    [document.getElementById('count-platforms'), new Set([].concat(...projects.map((p) => p.platforms))).size]
  ];
  const showCounters = (part) => counters.forEach(([element, value]) => { element.textContent = Math.round(value * part); });
  showCounters(1);
  // один раз рахуємо від нуля, коли смугу стає видно
  if (!calm && 'IntersectionObserver' in window) {
    const watcher = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      watcher.disconnect();
      const started = performance.now();
      const step = (now) => {
        const part = clamp((now - started) / 900);
        showCounters(ease(part));
        if (part < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    watcher.observe(find('.stats'));
  }

  /* ---------- Три головні проєкти ---------- */
  const tabs = document.querySelectorAll('[data-tab]');
  const thumb = find('.tabs__thumb');
  const fileName = find('.window .bar span');
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      tabs.forEach((other) => other.setAttribute('aria-selected', String(other === tab)));
      fileName.textContent = projects[index].file;
      thumb.style.transform = `translateX(calc(${index * 100}% + ${index * 4}px))`;
      document.querySelectorAll('[data-panel]').forEach((el) => { el.hidden = el.dataset.panel !== tab.dataset.tab; });
      document.querySelectorAll('[data-caption]').forEach((el) => { el.hidden = el.dataset.caption !== tab.dataset.tab; });
    });
  });

  /* ---------- Вікно, що росте, та шовк ---------- */
  const stage = find('.stage');
  const hero = find('.hero');
  const panel = find('.window');
  const caption = find('.caption');
  const silk = find('.silk');
  const back = find('.silk__back');
  const front = find('.silk__front');
  const base = find('.silk__base');
  const beam = find('.silk__beam');
  const hold = beam.firstElementChild;
  const bright = find('.silk__bright');
  let width = 0, height = 0, startY = 0, stageRange = 1;
  let progress = 0, growing = false;

  // шовк малюється один раз; from і step ділять нитки між шарами, light — яскрава копія для відблиску
  function drawSilk(canvas, from, step, light) {
    const ratio = Math.min(window.devicePixelRatio || 1, phone ? 1 : 1.25);
    canvas.width = width * 1.3 * ratio;
    canvas.height = height * 1.3 * ratio;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, width * 0.15 * ratio, height * 0.15 * ratio);
    ctx.lineWidth = light ? 1.4 : 1;
    const rows = phone ? 36 : 56;
    for (let i = from; i < rows; i += step) {
      const t = i / rows;
      ctx.beginPath();
      for (let x = -0.15 * width; x <= 1.15 * width; x += 18) {
        const u = x / width;
        const y = height * (0.62 + (t - 0.5) * (0.34 + 0.25 * Math.sin(u * 3 + 0.6)))
          + Math.sin(u * 4.2 + 0.6 + t * 2.4) * height * 0.13
          + Math.sin(u * 9 - 0.78 + t * 5) * height * 0.028
          - (u - 0.5) * height * 0.4;
        if (x === -0.15 * width) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const glow = Math.pow(Math.sin(t * Math.PI), 3);
      ctx.strokeStyle = light
        ? `rgba(255, 224, 166, ${0.1 + glow * 0.8})`
        : `rgba(${Math.round(150 + 70 * glow)}, ${Math.round(145 + 45 * glow)}, ${Math.round(138 + 6 * glow)}, ${0.05 + glow * 0.28})`;
      ctx.stroke();
    }
  }

  // під час прокрутки шари лише зсуваються: нитки розходяться, а по передніх проходить світло
  function paintSilk(p) {
    silk.style.opacity = 1 - p * 0.5;
    if (weak) return;
    front.style.transform = `translate3d(0, ${-22 * p}%, 0) rotate(${-5 * p}deg) scale(${1 + 0.18 * p})`;
    back.style.transform = `translate3d(0, ${7 * p}%, 0) rotate(${4 * p}deg) scale(${1 + 0.04 * p})`;
    const x = (clamp(p / 0.8) * 1.4 - 0.4) * width;
    beam.style.transform = `translate3d(${x}px, 0, 0)`;
    hold.style.transform = `translate3d(${-x}px, 0, 0)`;
  }

  function paintStage(p) {
    if (calm) return;
    const grow = ease(clamp(p / 0.7));
    panel.style.transform = `translateY(${startY * (1 - grow)}px) scale(${0.72 + 0.28 * grow})`;
    hero.style.opacity = 1 - clamp(p / 0.3);
    hero.style.transform = `translateY(${-60 * clamp(p / 0.4)}px)`;
    hero.style.visibility = p > 0.3 ? 'hidden' : 'visible';
    const shown = clamp((p - 0.62) / 0.18);
    caption.style.opacity = shown;
    caption.style.visibility = shown ? 'visible' : 'hidden';
    paintSilk(p);
  }
  const stageProgress = () => (calm ? 0 : clamp(scrollY / stageRange));

  // плавно наздоганяємо прокрутку і зупиняємось, коли наздогнали
  function follow() {
    const target = stageProgress();
    progress += (target - progress) * 0.16;
    if (Math.abs(target - progress) < 0.001) progress = target;
    paintStage(progress);
    growing = progress !== target;
    if (growing) requestAnimationFrame(follow);
  }

  // положення вікна залежить від висоти тексту над ним
  function placeWindow() {
    stageRange = Math.max(1, stage.offsetHeight - innerHeight);
    startY = hero.offsetTop + hero.offsetHeight + 44 - panel.offsetTop;
    progress = stageProgress();
    paintStage(progress);
  }
  function sizeSilk() {
    width = silk.clientWidth;
    height = silk.clientHeight;
    if (weak) {
      drawSilk(base, 0, 1);
    } else {
      drawSilk(back, 0, 2);
      drawSilk(base, 1, 2);
      drawSilk(bright, 1, 2, true);
    }
    paintStage(progress);
  }

  /* ---------- Лінія-комета ---------- */
  // На широкому екрані йде по бічних полях і переходить з боку на бік лише в порожніх проміжках;
  // на вузькому йде хвилею за плашками й підсвічує їх.
  // Щокадру перемальовується тільки маленьке полотно з кометою; пройдений шлях відкривається зсувом шару.
  const main = find('main');
  const thread = find('.thread');
  const guide = find('.thread__guide');
  const done = find('.thread__done');
  const clip = find('.thread__clip');
  const lit = clip.firstElementChild;
  const nodeLayer = find('.thread__nodes');
  const contact = find('.contact');
  const comet = find('.comet');
  const brush = comet.getContext('2d');
  const sky = find('.sky');
  const STEP = 6;
  const SIZE = 360;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  // хвіст: [довжина, товщина, колір]; слабкий пристрій малює лише ядро
  const TAIL = [[300, 8, 'rgba(205,183,143,.1)'], [150, 2, 'rgba(205,183,143,.75)'], [70, 2.5, '#fff4dc']];
  const layers = weak ? TAIL.slice(2) : TAIL;
  let nodes = [], points = [], boxes = [];
  // на вузькому екрані комета проходить за цими плашками й підсвічує їх
  const figures = document.querySelectorAll('.stats li');
  const plates = [...figures, ...cards, find('.how > div'), ...document.querySelectorAll('.principles li')];
  if (!weak && !calm) plates.forEach((plate) => plate.insertAdjacentHTML('beforeend', '<i class="glow" aria-hidden="true"></i>'));
  let total = 0, height_ = 0, shownLength = 0, flowing = false;

  comet.width = comet.height = SIZE * ratio;
  comet.style.width = comet.style.height = `${SIZE}px`;

  // світіння навколо голови малюємо один раз і далі просто копіюємо
  const halo = document.createElement('canvas');
  halo.width = halo.height = 64;
  const haloBrush = halo.getContext('2d');
  const shine = haloBrush.createRadialGradient(32, 32, 0, 32, 32, 32);
  shine.addColorStop(0, 'rgba(205,183,143,.7)');
  shine.addColorStop(1, 'rgba(205,183,143,0)');
  haloBrush.fillStyle = shine;
  haloBrush.fillRect(0, 0, 64, 64);

  // offsetTop не залежить від анімації появи, тому лінія не «пливе»
  const top = (element) => element.offsetTop;
  const bottom = (element) => element.offsetTop + element.offsetHeight;

  // перехід [x0, y0] → [x1, y1]: два широкі заокруглення та пологий відрізок між ними
  function turn(x0, y0, x1, y1) {
    const side = Math.sign(x1 - x0);
    const rx = Math.min(Math.abs(x1 - x0) / 2, (y1 - y0) * 0.9);
    const ry = (y1 - y0) * 0.42;
    const bx = x0 + side * rx, by = y0 + ry;
    const cx = x1 - side * rx, cy = y1 - ry;
    const length = Math.hypot(cx - bx, cy - by) || 1;
    // напрямок середнього відрізка (якщо його немає, беремо дотичну всього переходу)
    const ux = length > 2 ? (cx - bx) / length : side * 0.9;
    const uy = length > 2 ? (cy - by) / length : 0.44;
    const pull = rx * 0.55;
    return ` L ${x0} ${y0} C ${x0} ${y0 + ry * 0.55}, ${bx - ux * pull} ${by - uy * pull}, ${bx} ${by}`
      + ` L ${cx} ${cy} C ${cx + ux * pull} ${cy + uy * pull}, ${x1} ${y1 - ry * 0.55}, ${x1} ${y1}`;
  }

  // відстань від краю main: плашки лежать глибше, тому складаємо всі відступи
  function offsetInMain(element, side) {
    let sum = 0;
    for (let node = element; node && node !== main; node = node.offsetParent) sum += node[side];
    return sum;
  }
  const middleOf = (element) => offsetInMain(element, 'offsetTop') + element.offsetHeight / 2;

  // широкий екран: по бічних полях, переходи лише в порожніх проміжках
  function sidePath(w, start, stops) {
    const side = Math.max(8, (w - 1160) / 4 + 8);
    let x = w / 2;
    let d = `M ${x} ${start}`;
    [
      [start, top(find('.stats')) - 6, side],
      [bottom(catalog) + 6, top(find('.how')) - 6, w - side],
      [bottom(find('.how')) + 6, top(contact), w / 2]
    ].forEach(([from, to, next]) => {
      d += turn(x, from, next, to);
      x = next;
      stops.push([x, to]);
    });
    return d;
  }

  // вузький екран: одна плавна хвиля ближче до середини, за плашками
  function wavePath(w, start, stops) {
    const heading = find('#projects .title');
    const filterRow = find('.filters');
    const way = [[w / 2, start], [w * 0.3, middleOf(find('.stats'))]];
    // біля заголовка каталогу тримаємось правіше, щоб не перекреслити його
    way.push([w * 0.8, offsetInMain(heading, 'offsetTop')], [w * 0.8, offsetInMain(filterRow, 'offsetTop') + filterRow.offsetHeight]);
    plates.slice(figures.length).filter((plate) => !plate.hidden).forEach((plate, index) => {
      way.push([w * (index % 2 ? 0.72 : 0.28), middleOf(plate)]);
    });
    way.push([w / 2, top(contact)]);
    stops.push(way[way.length - 1]);
    return way.slice(1).reduce((d, [x, y], index) => {
      const [fromX, fromY] = way[index];
      const half = (y - fromY) / 2;
      return `${d} C ${fromX} ${fromY + half}, ${x} ${y - half}, ${x} ${y}`;
    }, `M ${way[0][0]} ${way[0][1]}`);
  }

  function buildThread() {
    const w = main.clientWidth;
    const start = stage.offsetHeight - 70;
    const narrow = w <= 860;
    const stops = [];
    const d = narrow ? wavePath(w, start, stops) : sidePath(w, start, stops);
    boxes = narrow && !weak && !calm ? plates.filter((plate) => !plate.hidden).map((plate) => ({
      plate,
      glow: plate.querySelector('.glow'),
      left: offsetInMain(plate, 'offsetLeft'),
      top: offsetInMain(plate, 'offsetTop'),
      height: plate.offsetHeight
    })) : [];
    if (!boxes.length) plates.forEach((plate) => plate.classList.remove('warm'));

    height_ = main.offsetHeight;
    sky.style.top = `${stage.offsetHeight}px`;
    thread.querySelectorAll('svg').forEach((svg) => svg.setAttribute('viewBox', `0 0 ${w} ${height_}`));
    clip.style.height = lit.style.height = `${height_}px`;
    guide.setAttribute('d', d);
    done.setAttribute('d', d);
    total = guide.getTotalLength();
    // таблиця точок, щоб не рахувати геометрію на кожному кадрі
    points = [];
    for (let length = 0; length < total + STEP; length += STEP) {
      const point = guide.getPointAtLength(Math.min(length, total));
      points.push([point.x, point.y]);
    }

    nodeLayer.innerHTML = stops.map(([cx, cy]) =>
      `<g class="node" data-y="${cy}"><circle class="ring" cx="${cx}" cy="${cy}" r="5"/><circle class="core" cx="${cx}" cy="${cy}" r="5"/></g>`).join('');
    nodes = nodeLayer.querySelectorAll('.node');
    shownLength = Math.min(shownLength, total);
    paintThread();
    drawThread();
  }

  function pointAt(length) {
    const index = Math.min(points.length - 2, Math.floor(length / STEP));
    const part = clamp(length / STEP - index);
    const [ax, ay] = points[index], [bx, by] = points[index + 1];
    return [ax + (bx - ax) * part, ay + (by - ay) * part];
  }

  // кінець лінії тримаємо на 65% висоти екрана, внизу сторінки домальовуємо повністю
  function wantedLength() {
    if (calm || scrollY + innerHeight >= root.scrollHeight - 4) return total;
    const target = scrollY + innerHeight * 0.65;
    let low = 0, high = points.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (points[middle][1] < target) low = middle + 1;
      else high = middle;
    }
    return Math.min(total, low * STEP);
  }

  function drawComet(head) {
    const shown = !calm && shownLength > 2 && shownLength < total - 2;
    comet.style.opacity = shown ? 1 : 0;
    if (!shown) return;
    const paths = layers.map(([length]) => {
      const path = [];
      for (let at = Math.max(0, shownLength - length); at < shownLength; at += STEP) path.push(pointAt(at));
      path.push(head);
      return path;
    });
    // полотно накриває тільки сам хвіст
    const left = Math.min(...paths[0].map((p) => p[0])) - 30;
    const upper = Math.min(...paths[0].map((p) => p[1])) - 30;
    comet.style.transform = `translate3d(${left}px, ${upper}px, 0)`;
    brush.setTransform(1, 0, 0, 1, 0, 0);
    brush.clearRect(0, 0, comet.width, comet.height);
    brush.setTransform(ratio, 0, 0, ratio, -left * ratio, -upper * ratio);
    brush.lineCap = 'round';
    paths.forEach((path, index) => {
      brush.beginPath();
      path.forEach(([x, y], n) => (n ? brush.lineTo(x, y) : brush.moveTo(x, y)));
      brush.lineWidth = layers[index][1];
      brush.strokeStyle = layers[index][2];
      brush.stroke();
    });
    if (!weak) brush.drawImage(halo, head[0] - 18, head[1] - 18, 36, 36);
    brush.beginPath();
    brush.arc(head[0], head[1], 4, 0, Math.PI * 2);
    brush.fillStyle = '#fff4dc';
    brush.fill();
  }

  function paintThread() {
    const head = pointAt(shownLength);
    const reached = shownLength >= total ? height_ : shownLength > 0 ? head[1] : 0;
    clip.style.transform = `translate3d(0, ${reached - height_}px, 0)`;
    lit.style.transform = `translate3d(0, ${height_ - reached}px, 0)`;
    drawComet(head);
    // світло з-за плашки: край спалахує, а тепла пляма йде за кометою
    const moving = shownLength > 2 && shownLength < total - 2;
    boxes.forEach(({ plate, glow, left, top: from, height }) => {
      const behind = moving && head[1] > from - 30 && head[1] < from + height + 30;
      plate.classList.toggle('warm', behind);
      if (behind) glow.style.transform = `translate3d(${head[0] - left}px, ${head[1] - from}px, 0)`;
    });
    nodes.forEach((node) => node.classList.toggle('lit', reached >= node.dataset.y - 6));
    contact.classList.toggle('reached', shownLength > total - 12);
  }
  function glide() {
    const target = wantedLength();
    shownLength += (target - shownLength) * 0.12;
    if (Math.abs(target - shownLength) < 0.6) shownLength = target;
    paintThread();
    flowing = shownLength !== target;
    if (flowing) requestAnimationFrame(glide);
  }
  function drawThread() {
    // прокрутка може прийти раніше, ніж лінія побудована
    if (!total || flowing) return;
    if (calm) { shownLength = total; paintThread(); return; }
    flowing = true;
    requestAnimationFrame(glide);
  }

  /* ---------- Зоряне небо ---------- */
  // нерухомі зорі — картинка в CSS; мерехтять лише кілька окремих точок
  if (!calm && !weak) {
    const amount = phone ? 14 : 28;
    sky.innerHTML = Array.from({ length: amount }, (_, n) =>
      `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${((n + Math.random()) / amount * 100).toFixed(1)}%;animation-delay:${(-Math.random() * 6).toFixed(1)}s;animation-duration:${(3 + Math.random() * 4).toFixed(1)}s"></i>`).join('')
      + '<b></b>';
    // мерехтять тільки зорі, які зараз на екрані
    if ('IntersectionObserver' in window) {
      const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle('on', entry.isIntersecting)));
      sky.querySelectorAll('i').forEach((dot) => watcher.observe(dot));
    }
    const star = sky.querySelector('b');
    // зрідка пролітає падаюча зірка в межах екрана
    if (star.animate) setInterval(() => {
      const offset = scrollY - sky.offsetTop;
      if (document.hidden || offset + innerHeight < 200) return;
      star.style.left = `${20 + Math.random() * 70}%`;
      star.style.top = `${Math.max(0, offset) + Math.random() * innerHeight * 0.5}px`;
      star.animate([
        { opacity: 0, transform: 'translate3d(0,0,0) rotate(-28deg)' },
        { opacity: 0.9, offset: 0.2 },
        { opacity: 0, transform: 'translate3d(-260px,138px,0) rotate(-28deg)' }
      ], { duration: 1100, easing: 'ease-out' });
    }, 7000);
  }

  // кілька змін поспіль — одна перебудова
  let pending = 0;
  function scheduleThread() {
    clearTimeout(pending);
    pending = setTimeout(buildThread, 150);
  }

  /* ---------- Запуск ---------- */
  addEventListener('scroll', () => {
    if (!calm && !growing) { growing = true; requestAnimationFrame(follow); }
    drawThread();
  }, { passive: true });

  // на телефоні висота «стрибає» через адресний рядок, тому реагуємо лише на зміну ширини
  let lastWidth = innerWidth;
  addEventListener('resize', () => {
    if (phone && innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    placeWindow();
    sizeSilk();
    scheduleThread();
  });
  // повернення кнопкою «Назад» відновлює сторінку з пам'яті: перераховуємо лінію
  addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    flowing = growing = false;
    placeWindow();
    scheduleThread();
  });

  placeWindow();
  if (document.fonts) document.fonts.ready.then(placeWindow);
  // шовк малюємо після першого кадру, щоб текст з'явився одразу
  requestAnimationFrame(() => setTimeout(sizeSilk, 0));
  // лінія нижче першого екрана; фільтри й мова змінюють висоту сторінки, тоді будуємо заново
  if ('ResizeObserver' in window) new ResizeObserver(scheduleThread).observe(main);
  else scheduleThread();
  window.SITE.reveal(document.querySelectorAll('.reveal'));
})();
