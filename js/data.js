// Єдине місце з даними сайту: контакти та проєкти.
// Новий проєкт — це один новий об'єкт у списку; картка, лічильники й сторінка з'являться самі.
// Тексти записані парами: [українська, англійська].

// Порожній рядок = кнопка поки неактивна
window.CONTACTS = {
  telegram: 'idelzss', // нік без @
  email: 'artem.shesniak@gmail.com'
};

// image: обкладинка картки, shots: скріншоти на сторінці проєкту, наприклад ['assets/shots/skillkit-1.webp'] (порожньо = заглушка)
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
  },
  {
    id: 'skillkit', name: 'SkillKit', kind: 'Telegram Bot', platforms: ['telegram'], image: '', repo: 'skillkit',
    stack: ['Python', 'aiogram', 'SQLAlchemy', 'SQLite'],
    subtitle: ['Довідник програм за професіями', 'A software directory by profession'],
    summary: ['Бот допомагає знайти софт для своєї професії та приймає пропозиції нових програм.', 'The bot helps you find software for your profession and accepts suggestions.'],
    about: ['Користувач обирає напрямок, потім професію й отримує список програм.', 'Pick a field, then a profession, and get a list of programs.'],
    file: 'skillkit/main.py',
    goal: ['Новачкові складно зрозуміти, які програми потрібні для обраної професії. Бот показує готовий список з описами й посиланнями.', 'A beginner rarely knows which software a profession needs. The bot gives a ready list with descriptions and links.'],
    how: [
      [['Напрямок', 'Field'], ['Користувач обирає напрямок кнопками, наприклад дизайн чи розробку.', 'The user picks a field with buttons, such as design or development.']],
      [['Професія', 'Profession'], ['Далі обирає професію в цьому напрямку.', 'Then a profession within that field.']],
      [['Програми', 'Software'], ['Бот видає список програм з особливостями та посиланнями.', 'The bot lists programs with highlights and links.']],
      [['Пропозиції', 'Suggestions'], ['Нові записи пропонують через /suggest, а адмін схвалює їх або відхиляє.', 'New entries come in via /suggest and the admin approves or rejects them.']],
    ],
    groups: [
      [['Бот', 'Bot'], ['Python', 'aiogram']],
      [['Дані', 'Data'], ['SQLAlchemy', 'SQLite']],
    ],
    commands: [
      'git clone https://github.com/idelzss/skillkit.git',
      'cd skillkit',
      'pip install -r requirements.txt',
      'python create_models.py',
      'python main.py',
    ],
    needs: [
      ['Python та токен бота від @BotFather.', 'Python and a bot token from @BotFather.'],
      ['Файл .env із BOT_TOKEN та ADMIN_ID (твій Telegram ID для адмінки).', 'A .env file with BOT_TOKEN and ADMIN_ID (your Telegram ID for the admin panel).'],
    ],
    features: [
      ['Опис, особливості та посилання для кожної програми.', 'A description, highlights and links for every program.'],
      ['Пропозиція нової програми, професії чи напрямку командою /suggest.', 'Suggest a program, profession or field with /suggest.'],
      ['Адмін-панель для додавання й видалення записів.', 'An admin panel for adding and removing entries.'],
      ['Заявки користувачів можна схвалити або відхилити.', 'User suggestions can be approved or rejected.']
    ]
  },
  {
    id: 'sport', name: 'SportTracker', kind: 'Web + API', platforms: ['web', 'api'], image: '', repo: 'SportTracker',
    stack: ['Python', 'Django', 'Bootstrap'],
    subtitle: ['Трекер тренувань і харчування', 'A workout and nutrition tracker'],
    summary: ['Вебзастосунок на Django, де можна вести розклад тренувань і записувати їжу.', 'A Django web app for keeping a workout schedule and logging food.'],
    about: ['Вебзастосунок із власними сторінками та окремою частиною для API.', 'A web app with its own pages and a separate API part.'],
    file: 'sport-tracker/manage.py',
    goal: ['План тренувань і записи про їжу зазвичай живуть у різних місцях. Тут вони в одному кабінеті, і видно, скільки ще залишилось на сьогодні.', 'Training plans and food logs usually live apart. Here they share one account, and you see what is left for today.'],
    how: [
      [['Акаунт', 'Account'], ['Реєстрація та вхід.', 'Sign up and sign in.']],
      [['Розклад', 'Schedule'], ['Обираєш дні тижня та групи м’язів.', 'Pick weekdays and muscle groups.']],
      [['Харчування', 'Food'], ['Вводиш назву страви й вагу, а калорії та БЖВ підтягуються з CalorieNinjas.', 'Enter a dish and its weight; calories and macros come from CalorieNinjas.']],
      [['Підсумок', 'Summary'], ['Бачиш, скільки калорій і БЖВ залишилось до денного плану.', 'See how many calories and macros remain in the daily plan.']],
    ],
    groups: [
      [['Бекенд', 'Backend'], ['Python', 'Django', 'Django REST Framework']],
      [['API', 'API'], ['drf-spectacular', 'Swagger', 'CalorieNinjas']],
      [['Інтерфейс і дані', 'Interface and data'], ['Bootstrap', 'SQLite']],
    ],
    commands: [
      'git clone https://github.com/idelzss/SportTracker.git',
      'cd SportTracker',
      'pip install -r requirements.txt requests',
      'python manage.py migrate',
      'python manage.py runserver',
    ],
    needs: [
      ['Файл .env із DJANGO_SECRET_KEY, DEBUG, ALLOWED_HOSTS та API_KEY (CalorieNinjas).', 'A .env file with DJANGO_SECRET_KEY, DEBUG, ALLOWED_HOSTS and API_KEY (CalorieNinjas).'],
      ['Опис API відкривається за адресою /api/swagger/.', 'The API reference opens at /api/swagger/.'],
    ],
    features: [
      ['Реєстрація та вхід.', 'Sign-up and sign-in.'],
      ['Розклад тренувань.', 'A workout schedule.'],
      ['Записи про їжу.', 'Food entries.'],
      ['Підсумок харчування.', 'A nutrition summary.']
    ]
  },
  {
    id: 'carsharing', name: 'Car Sharing API', kind: 'API', platforms: ['api'], image: '', repo: 'Carshering-FastAPI',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'JWT'],
    subtitle: ['Бекенд для каршерингу', 'A car-sharing backend'],
    summary: ['API з акаунтами, пошуком авто та орендою.', 'An API with accounts, car search and rentals.'],
    about: ['Серверна частина сервісу оренди авто, поділена на окремі модулі.', 'The server side of a car rental service, split into separate modules.'],
    file: 'car-sharing/main.py',
    goal: ['Сервісу оренди авто потрібна серверна частина: хто користувач, які машини є, де найближча і чи вільна вона.', 'A car rental service needs a backend: who the user is, which cars exist, which one is nearest and whether it is free.'],
    how: [
      [['Реєстрація', 'Sign-up'], ['Користувач створює акаунт і активує його за посиланням з листа.', 'The user creates an account and activates it from an email link.']],
      [['Вхід', 'Sign-in'], ['Сервер видає JWT-токен, з яким ідуть захищені запити.', 'The server issues a JWT used for protected requests.']],
      [['Пошук', 'Search'], ['Можна отримати список авто й дізнатися відстань до машини.', 'List the cars and check the distance to one.']],
      [['Оренда', 'Rent'], ['Авто позначається зайнятим, а після завершення строку знову стає вільним.', 'The car is marked busy and becomes free again when the time ends.']],
    ],
    groups: [
      [['Бекенд', 'Backend'], ['Python', 'FastAPI', 'Pydantic']],
      [['Дані', 'Data'], ['SQLAlchemy', 'aiosqlite']],
      [['Безпека', 'Security'], ['JWT', 'bcrypt']],
      [['Інше', 'Other'], ['fastapi-mail', 'geopy']],
    ],
    commands: [
      'git clone https://github.com/idelzss/Carshering-FastAPI.git',
      'cd Carshering-FastAPI',
      'pip install -r requirements.txt',
      'uvicorn main:app --reload',
    ],
    needs: [
      ['Файл .env із JWT_SECRET, DATABASE та налаштуваннями пошти MAIL_*.', 'A .env file with JWT_SECRET, DATABASE and the MAIL_* settings.'],
      ['Інтерактивна документація відкривається за адресою /docs.', 'Interactive docs open at /docs.'],
    ],
    features: [
      ['Реєстрація з активацією через пошту та вхід за JWT.', 'Sign-up with email activation and JWT sign-in.'],
      ['Список авто, додавання машини та відстань до неї.', 'Car list, adding a car and distance to it.'],
      ['Оренда з автоматичним звільненням авто.', 'Rentals that free the car automatically.'],
      ['Профіль користувача та зміна пароля.', 'User profile and password change.']
    ]
  },
  {
    id: 'converter', name: 'Format Converter', kind: 'API', platforms: ['api'], image: '',
    stack: ['Python', 'FastAPI', 'Pillow', 'pydub'],
    subtitle: ['Конвертер файлів', 'A file converter'],
    summary: ['Перетворює аудіо та зображення, а також PDF у Word і PowerPoint та назад.', 'Converts audio and images, and turns PDF into Word or PowerPoint and back.'],
    about: ['Сервіс приймає файл і повертає його в іншому форматі.', 'The service takes a file and returns it in another format.'],
    file: 'format-converter/app.py',
    goal: ['Щоб перетворити файл, люди шукають випадкові сайти. Сервіс дає один API для аудіо, зображень і документів.', 'People convert files on random websites. This service offers one API for audio, images and documents.'],
    how: [
      [['Файл', 'Upload'], ['Клієнт надсилає файл на адресу потрібного перетворення.', 'The client posts a file to the matching endpoint.']],
      [['Перетворення', 'Conversion'], ['Сервер обробляє його відповідною бібліотекою.', 'The server processes it with the right library.']],
      [['Результат', 'Result'], ['У відповідь повертається готовий файл у новому форматі.', 'The response is the finished file in the new format.']],
    ],
    groups: [
      [['Бекенд', 'Backend'], ['Python', 'FastAPI']],
      [['Медіа', 'Media'], ['Pillow', 'pydub']],
      [['Документи', 'Documents'], ['pdf2docx', 'Aspose.Slides', 'ConvertAPI']],
    ],
    needs: [
      ['HTTP-запит із файлом: окремі адреси для аудіо, зображень, PDF, Word і PowerPoint.', 'An HTTP request with a file: separate endpoints for audio, images, PDF, Word and PowerPoint.'],
      ['Сервер із Python та FFmpeg для аудіо.', 'A server with Python and FFmpeg for audio.'],
      ['Ключ стороннього сервісу для частини документів.', 'A third-party service key for some document types.'],
    ],
    features: [
      ['Перетворення аудіо між форматами.', 'Audio conversion between formats.'],
      ['Перетворення зображень.', 'Image conversion.'],
      ['PDF у Word і Word у PDF.', 'PDF to Word and Word to PDF.'],
      ['PDF у PowerPoint і PowerPoint у PDF.', 'PDF to PowerPoint and PowerPoint to PDF.']
    ]
  },
  {
    id: 'shop', name: 'Shop', kind: 'Web', platforms: ['web'], image: '', wip: true,
    stack: ['Python', 'Flask', 'SQLAlchemy'],
    subtitle: ['Основа інтернет-магазину', 'The base of an online store'],
    summary: ['Моделі товарів, кошика, замовлень і користувачів. Проєкт ще в роботі.', 'Models for items, cart, orders and users. Still in progress.'],
    about: ['Заготовка інтернет-магазину: поки описана структура даних, сторінки ще попереду.', 'The start of an online store: the data structure is in place, the pages are still to come.'],
    file: 'shop/app.py',
    goal: ['Інтернет-магазину потрібно тримати разом товари, кошик, замовлення й покупців. Поки що готова саме ця основа.', 'An online store has to tie together items, cart, orders and buyers. So far that foundation is what exists.'],
    how: [
      [['Структура даних', 'Data structure'], ['Описані моделі користувача, товару, кошика та замовлення.', 'User, item, cart and order models are defined.']],
      [['Далі', 'Next'], ['Сторінки й логіка покупки ще попереду.', 'Pages and the buying flow are still to come.']],
    ],
    groups: [
      [['Бекенд', 'Backend'], ['Python', 'Flask']],
      [['Дані', 'Data'], ['SQLAlchemy']],
    ],
    needs: [
      ['Проєкт ще в розробці, готової версії для встановлення немає.', 'Still in progress; there is no installable version yet.'],
    ],
    features: [
      ['Модель користувача.', 'A user model.'],
      ['Модель товару.', 'An item model.'],
      ['Модель кошика.', 'A cart model.'],
      ['Модель замовлення.', 'An order model.']
    ]
  }
];

// Поки на сайті лише ці проєкти. Щоб показати інші, допиши їхні id або прибери ці два рядки.
window.PROJECTS = window.PROJECTS.filter((project) => ['leads', 'carousel'].includes(project.id));
