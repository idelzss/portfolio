// Єдине місце з даними сайту: контакти та проєкти.
// Новий проєкт — це один новий об'єкт у списку; картка, лічильники й сторінка з'являться самі.
// Тексти записані парами: [українська, англійська].

// Порожній рядок = кнопка поки неактивна
window.CONTACTS = {
  telegram: 'idelzss', // нік без @
  email: 'artem.shesniak@gmail.com'
};

// image: обкладинка картки, shots: скріншоти на сторінці проєкту, наприклад ['assets/shots/leads-1.webp'] (порожньо = заглушка)
// how: [заголовок, опис] для кожного кроку; commands є лише у відкритих проєктів; needs: що потрібно для запуску чи інтеграції
window.PROJECTS = [
  {
    id: 'leads', name: 'TG Lead Filter', kind: 'Telegram Mini App', platforms: ['telegram', 'web'], image: 'assets/shots/leads-1.webp',
    shots: ['assets/shots/leads-1.webp', 'assets/shots/leads-2.webp'],
    full: ['assets/shots/leads-1-full.webp', 'assets/shots/leads-2-full.webp'],
    stack: ['Python', 'FastAPI', 'Telethon', 'Docker', 'aiosqlite', 'pytest'],
    subtitle: ['Mini App для відбору лідів', 'A Mini App for sorting leads'],
    summary: ['Ліди показуються картками: кожного можна схвалити або відхилити, а схваленим надсилається перше повідомлення.', 'Leads appear as cards you approve or reject, and approved ones get a first message.'],
    about: ['Інструмент усередині Telegram: оператор переглядає лідів по одному й вирішує, кому написати.', 'A tool inside Telegram: the operator reviews leads one by one and decides whom to write to.'],
    file: 'tg-lead-filter/main.py',
    goal: ['Відбирати людей для першого повідомлення вручну довго: треба відкрити кожен профіль, оцінити його й написати. Тут рішення займає один дотик, а відправлення відбувається саме.', 'Picking people to contact by hand is slow: open each profile, judge it, write. Here a decision takes one tap and the sending happens by itself.'],
    how: [
      [['Список', 'The list'], ['Оператор надсилає боту імена або посилання, повтори відсіюються.', 'The operator sends the bot usernames or links; duplicates are dropped.']],
      [['Профілі', 'Profiles'], ['Сервіс заздалегідь підтягує аватар та опис кожного профілю.', 'The service fetches each avatar and bio in advance.']],
      [['Рішення', 'The decision'], ['У Mini App видно картку з двома кнопками: схвалити або відхилити.', 'The Mini App shows a card with two buttons: approve or reject.']],
      [['Повідомлення', 'The message'], ['Схваленому надсилається перше повідомлення з дотриманням денного ліміту.', 'An approved lead gets a first message within the daily limit.']],
    ],
    groups: [
      [['Бекенд', 'Backend'], ['Python', 'FastAPI', 'aiosqlite', 'pydantic-settings']],
      [['Telegram', 'Telegram'], ['Telethon', 'Mini App']],
      [['Інтерфейс', 'Interface'], ['HTML', 'CSS', 'JavaScript']],
      [['Запуск і якість', 'Delivery'], ['Docker', 'pytest']],
    ],
    needs: [
      ['Власний сервер із Docker.', 'Your own server with Docker.'],
      ['Адреса з HTTPS: без неї Mini App не відкриється.', 'An HTTPS address, which a Mini App requires.'],
      ['Бот від @BotFather та ключі Telegram API.', 'A bot from @BotFather and Telegram API keys.'],
      ['Telegram-акаунти, з яких надсилатимуться повідомлення.', 'Telegram accounts to send the messages from.'],
    ],
    features: [
      ['Картка ліда з аватаром, іменем і описом профілю.', 'A lead card with avatar, name and profile bio.'],
      ['Додавання лідів списком через бота.', 'Adding leads in bulk through a bot.'],
      ['Денний ліміт на відправлення повідомлень.', 'A daily limit on outgoing messages.'],
      ['Доступ лише для дозволених адміністраторів.', 'Access for allowed administrators only.'],
      ['Автоматичні тести на pytest.', 'Automated tests with pytest.']
    ]
  },
  {
    id: 'carousel', name: 'Carousel Bot', kind: 'Telegram Bot', platforms: ['telegram'], image: 'assets/shots/carousel-1.webp',
    shots: ['assets/shots/carousel-1.webp', 'assets/shots/carousel-2.webp', 'assets/shots/carousel-3.webp'],
    stack: ['Python', 'Gemini', 'Groq', 'DeepSeek'],
    subtitle: ['Каруселі для Instagram із тексту', 'Instagram carousels from text'],
    summary: ['Надсилаєш боту текст і отримуєш готові слайди з фонами та опис для допису.', 'Send the bot a text and get finished slides with backgrounds and a caption.'],
    about: ['Telegram-бот, який перетворює звичайний текст на карусель. Допис публікується вручну.', 'A Telegram bot that turns plain text into a carousel. Posts are published by hand.'],
    file: 'carousel-bot/bot.py',
    goal: ['Зробити карусель для Instagram вручну означає писати, ділити текст на слайди, шукати фони й верстати. Бот робить це з одного повідомлення.', 'Making an Instagram carousel by hand means writing, splitting, finding backgrounds and laying out slides. The bot does it from one message.'],
    how: [
      [['Текст', 'The text'], ['Ти надсилаєш боту звичайний текст, за бажанням разом із фото товару.', 'You send plain text, optionally with a product photo.']],
      [['Редагування', 'Editing'], ['ШІ виправляє помилки й ділить текст на 5⁠–⁠8 слайдів.', 'AI fixes mistakes and splits the text into 5⁠–⁠8 slides.']],
      [['Фони', 'Backgrounds'], ['Під настрій і тему генеруються зображення.', 'Images are generated to match the mood and topic.']],
      [['Готовий допис', 'The post'], ['Бот повертає слайди 1080×1350 та опис із хештегами.', 'The bot returns 1080×1350 slides and a caption with hashtags.']],
    ],
    groups: [
      [['Бот', 'Bot'], ['Python', 'aiogram']],
      [['Тексти', 'Text'], ['Groq', 'DeepSeek', 'Gemini']],
      [['Зображення', 'Images'], ['FLUX.1 (Hugging Face)', 'Pillow']],
    ],
    needs: [
      ['Python та токен бота від @BotFather.', 'Python and a bot token from @BotFather.'],
      ['Файл .env із ключами TELEGRAM_BOT_TOKEN, GROQ_API_KEY, DEEPSEEK_API_KEY, GEMINI_API_KEY, HF_API_KEY.', 'A .env file with TELEGRAM_BOT_TOKEN, GROQ_API_KEY, DEEPSEEK_API_KEY, GEMINI_API_KEY and HF_API_KEY.'],
    ],
    features: [
      ['ШІ виправляє текст і ділить його на 5⁠–⁠8 слайдів.', 'AI edits the text and splits it into 5⁠–⁠8 slides.'],
      ['Генерує фони під настрій і тему тексту.', 'Generates backgrounds to match the mood and topic.'],
      ['Накладає текст і номер слайда на зображення.', 'Puts the text and slide number on each image.'],
      ['Пише опис допису з хештегами.', 'Writes a caption with hashtags.']
    ]
  }
];
