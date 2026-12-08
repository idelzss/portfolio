// Тексти інтерфейсу двома мовами (тексти проєктів лежать у data.js).
// Звичайна змінна, а не JSON-файл, щоб сайт працював і при відкритті з диска.
window.I18N = {
  uk: {
    'meta.title': 'Artem — проєкти', skip: 'Перейти до змісту',
    'nav.projects': 'Проєкти', 'nav.how': 'Як я працюю', 'nav.contact': 'Контакти', write: 'Написати',
    'hero.title1': 'Від ідеї', 'hero.title2': 'до готового продукту', 'hero.lead': 'Сайти, фронтенд, бекенд, боти, AI-інтеграції, автоматизація та не тільки. Тут зібрані мої проєкти.', 'hero.catalog': 'Каталог проєктів',
    'lead.one': 'Потрібен лендинг', 'lead.two': 'Шукаю розробника бота', 'lead.three': 'Автоматизувати звіти', 'lead.yes': 'Схвалити', 'lead.no': 'Відхилити',
    'slide.one': 'Слайд 1. Гачок', 'slide.two': 'Слайд 2. Суть', 'slide.three': 'Слайд 3. Висновок', 'kit.one': 'Дизайн', 'kit.two': 'Розробка', 'kit.three': 'Запропонувати софт',
    note: 'Умовний вигляд, тут буде скріншот',
    'main.leads': 'Ліди з Telegram картками: схвалити або відхилити в один дотик.', 'main.carousel': 'Надсилаєш текст і отримуєш готову карусель для Instagram.', 'main.skillkit': 'Бот, який підказує програми для вашої професії.',
    'stat.projects': 'проєкти в каталозі', 'stat.platforms': 'платформи запуску: Telegram / Web', 'stat.trackers': 'сторонніх трекерів на сайті',
    'catalog.title': 'Усі проєкти', 'filter.all': 'Усі', shot: 'Тут буде скріншот', view: 'Відкрити', open: 'Код на GitHub ↗', closed: 'Закритий код', more: 'Детальніше', wip: 'У розробці',
    'how.title': 'Як я працюю', 'how.intro': 'Чотири речі, яких тримаюся в кожному проєкті, великому чи малому.',
    p1: 'Спочатку задача', 'p1.text': 'Спершу з’ясовую, що саме треба вирішити, а вже потім обираю інструменти.',
    p2: 'Безпека з першого дня', 'p2.text': 'Про захист даних і доступів думаю із самого початку, а не наприкінці.',
    p3: 'Нічого зайвого', 'p3.text': 'Пишу акуратний і чистий код, а інтерфейс роблю простим: зрозумілим без інструкцій і швидким навіть на слабкому телефоні.',
    p4: 'Передача без загадок', 'p4.text': 'Перевіряю, що все працює, і віддаю код з інструкцією запуску.',
    'contact.title': 'Є завдання чи запитання?', 'contact.soon': 'Telegram і пошта: додати пізніше.', 'contact.ready': 'Напишіть, відповім.', 'contact.mail': 'Пошта', 'contact.copied': 'Адресу скопійовано',
    'footer.about': 'Сайти, фронтенд, бекенд, боти, AI-інтеграції, автоматизація та не тільки.',
    back: '← Усі проєкти', 's.shots': 'Інтерфейс', 'h.shots': 'Знімки екрана', 's.about': 'Про проєкт', 'h.about': 'Опис і мета', goal: 'Яку проблему вирішує', 's.how': 'Як працює', 'h.how': 'Принцип роботи', 's.features': 'Можливості', 'h.features': 'Що вміє', 's.stack': 'Стек', 'h.stack': 'Технології', 's.setup': 'Запуск', 'h.setup': 'Встановлення та інтеграція', needs: 'Що потрібно', closedNote: 'Код цього проєкту закритий. Напишіть, і обговоримо інтеграцію під ваші задачі.', discuss: 'Обговорити інтеграцію', prev: 'Попередній', next: 'Наступний', missing: 'Проєкт не знайдено'
  },
  en: {
    'meta.title': 'Artem — projects', skip: 'Skip to content',
    'nav.projects': 'Projects', 'nav.how': 'How I work', 'nav.contact': 'Contacts', write: 'Message',
    'hero.title1': 'From an idea', 'hero.title2': 'to a finished product', 'hero.lead': 'Websites, frontend, backend, bots, AI integrations, automation and more. My projects are collected here.', 'hero.catalog': 'Project catalogue',
    'lead.one': 'Need a landing page', 'lead.two': 'Looking for a bot developer', 'lead.three': 'Automate our reports', 'lead.yes': 'Approve', 'lead.no': 'Reject',
    'slide.one': 'Slide 1. Hook', 'slide.two': 'Slide 2. Point', 'slide.three': 'Slide 3. Takeaway', 'kit.one': 'Design', 'kit.two': 'Development', 'kit.three': 'Suggest software',
    note: 'A mock-up; a screenshot goes here',
    'main.leads': 'Telegram leads as cards: approve or reject with one tap.', 'main.carousel': 'Send a text and get a finished Instagram carousel.', 'main.skillkit': 'A bot that suggests software for your profession.',
    'stat.projects': 'projects in the catalogue', 'stat.platforms': 'platforms: Telegram / Web', 'stat.trackers': 'third-party trackers on this site',
    'catalog.title': 'All projects', 'filter.all': 'All', shot: 'Screenshot goes here', view: 'Open', open: 'Code on GitHub ↗', closed: 'Private code', more: 'Details', wip: 'In progress',
    'how.title': 'How I work', 'how.intro': 'Four things I stick to in every project, big or small.',
    p1: 'The task comes first', 'p1.text': 'First I work out what actually needs solving, and only then pick the tools.',
    p2: 'Security from day one', 'p2.text': 'I think about protecting data and access from the start, not at the end.',
    p3: 'Nothing extra', 'p3.text': 'I write neat, clean code and keep the interface simple: clear without instructions and fast even on a weak phone.',
    p4: 'A clear handover', 'p4.text': 'I check that everything works and hand over the code with setup instructions.',
    'contact.title': 'Have a task or a question?', 'contact.soon': 'Telegram and email: to be added later.', 'contact.ready': 'Write to me, I will reply.', 'contact.mail': 'Email', 'contact.copied': 'Address copied',
    'footer.about': 'Websites, frontend, backend, bots, AI integrations, automation and more.',
    back: '← All projects', 's.shots': 'Interface', 'h.shots': 'Screenshots', 's.about': 'About', 'h.about': 'Description and goal', goal: 'The problem it solves', 's.how': 'How it works', 'h.how': 'Step by step', 's.features': 'Features', 'h.features': 'What it can do', 's.stack': 'Stack', 'h.stack': 'Technologies', 's.setup': 'Setup', 'h.setup': 'Installation and integration', needs: 'What you need', closedNote: 'The code of this project is private. Write to me and we will discuss an integration for your tasks.', discuss: 'Discuss an integration', prev: 'Previous', next: 'Next', missing: 'Project not found'
  }
};
