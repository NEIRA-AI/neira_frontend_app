// Texts copied from the previous cabinet's onboarding (ru/en).
const ru = {
  dialogTitle: "Создание ИИ-агента",
  progress: "Шаг {{current}} из {{total}}",
  optional: "необязательно",
  next: "Далее",
  back: "Назад",
  retry: "Попробовать снова",
  validation: {
    required: "Заполните поле",
    tooLong: "Слишком длинный текст",
  },
  errors: {
    generic: "Что-то пошло не так. Попробуйте ещё раз",
  },
  welcome: {
    title: "Добро пожаловать! 👋",
    description:
      "Создайте ИИ-агента всего за 4 простых шага. Через пару минут он ответит вашему первому клиенту",
    trial: "<b>7 дней тестового периода</b> и <b>150 диалогов</b>!",
    cta: "Создать агента",
  },
  basics: {
    title: "Создание агента",
    description: "Укажите имя и основную задачу",
    nameLabel: "Имя агента",
    namePlaceholder: "Алина",
    typeLabel: "Тип агента",
    types: {
      chat: "Чат-бот",
      calls: "Звонки",
    },
    soon: "Soon",
    taskLabel: "Главная задача",
    taskHint: "Можно выбрать несколько — первая будет основной",
    tasks: {
      booking: "Записывать клиентов",
      bid_collector: "Собирать заявки",
      consultant: "Отвечать на вопросы",
      seller: "Продавать",
    },
    preview: {
      namePlaceholder: "Имя агента",
      descriptionPlaceholder: "Описание появится здесь после заполнения поля.",
      tasks: {
        booking:
          "Записывает клиентов на услуги: подбирает удобное время и уточняет детали.",
        bid_collector:
          "Выясняет, что нужно клиенту, и собирает контакты для заявки.",
        consultant:
          "Отвечает на вопросы клиентов и помогает выбрать подходящий вариант.",
        seller: "Рассказывает о предложении и доводит клиента до покупки.",
      },
    },
    validation: {
      taskRequired: "Выберите главную задачу",
    },
  },
  site: {
    title: "Начнём с Вашего сайта",
    description: "Дайте ссылку, и мы найдём на нём услуги, цены и контакты",
    siteUrlLabel: "Сайт компании",
    noSite: "У меня нет сайта",
    submit: "Изучить сайт",
    toneLabel: "Тон общения",
    tone: {
      business: "По-деловому",
      friendly: "Дружелюбно",
    },
    addressingLabel: "Обращение",
    addressing: {
      formal: "Всегда на «вы»",
      informal: "Всегда на «ты»",
    },
    languageLabel: "Язык ответа",
    language: {
      client_language: "Отвечает на языке клиента",
      ru: "Всегда на русском",
      en: "Всегда на английском",
    },
    validation: {
      invalidUrl: "Проверьте адрес сайта",
    },
  },
  preview: {
    companyPlaceholder: "Ваша компания",
    goal: "Моя цель",
    goalPlaceholder: "Тут будет цель",
    about: "О компании",
    aboutPlaceholder: "Тут будет информация о вашей компании",
    addressing: "Обращение",
    tone: {
      friendly: "Дружелюбный тон",
      business: "Деловой тон",
    },
    addressingChip: {
      formal: "Обращается на вы",
      informal: "Обращается на ты",
    },
  },
  business: {
    title: "Информация о компании",
    description:
      "Проверьте и поправьте: агент будет отвечать только по этим данным",
    siteWarning: "Не удалось полностью изучить сайт, заполните данные вручную",
    aboutCompanyLabel: "О компании",
    aboutCompanyPlaceholder: "Салон красоты у метро: маникюр, педикюр и брови",
    goodsLabel: "Описание услуг и цены",
    goodsPlaceholder: "Маникюр с покрытием — 1500 ₽, 1,5 часа",
    faqLabel: "Частые вопросы",
    faqPlaceholder: "Можно записаться вечером? — Да, работаем до 22:00",
    benefitsLabel: "Преимущества",
    benefitsPlaceholder: "Гарантия 7 дней на покрытие, мастера с опытом",
  },
  knowledge: {
    title: "Что знает агент:",
    items: {
      about: "Чем занимаетесь",
      goods: "Услуги и цены",
      faq: "Частые вопросы",
      benefits: "Преимущества",
    },
    readiness: "Готовность базы знаний",
    hint: "Чем больше агент знает, тем реже зовёт менеджера",
  },
  agent: {
    aimTemplates: {
      booking:
        "Записывать клиентов на услуги: подбирать удобное время и уточнять детали записи",
      consultant:
        "Отвечать на вопросы клиентов и помогать подобрать подходящий вариант",
      bid_collector:
        "Выяснить, что нужно клиенту, и собрать его контакты для заявки",
      seller:
        "Выявить потребность клиента, рассказать о предложении и довести до покупки",
      estimator:
        "Собрать параметры, нужные для расчёта стоимости, и объяснить, как он делается",
    },
  },
  channels: {
    title: "Где вам пишут клиенты?",
    description: "Подключим эти каналы после теста, можно выбрать несколько",
    agent: "Ваш ИИ-Агент",
    emptyPreview: "Выберите каналы",
    submit: "Создать агента",
  },
  processing: {
    site: {
      hints: [
        "Находим товары, услуги и цены…",
        "Читаем, чем занимается компания…",
        "Готовим описание бизнеса…",
      ],
    },
    complete: {
      hints: [
        "Изучаем страницы сайта…",
        "Составляем инструкцию для агента…",
        "Настраиваем стиль общения…",
        "Проверяем результат…",
        "Почти готово, ещё немного…",
      ],
    },
  },
  done: {
    title: "Ваш агент готов!",
    description:
      "Напишите ей как клиент и посмотрите, как она отвечает. Поправить можно в любой момент",
    summary: {
      knows: "Знает",
      knowsSite: "Сайт {{host}}",
      knowsProfile: "Данные о компании",
      goal: "Цель",
      channel: "Канал связи",
      noChannel: "Подключите после теста",
      style: "Стиль общения",
    },
    goals: {
      booking: "Записать на процедуру",
      bid_collector: "Собрать заявку",
      consultant: "Ответить на вопросы",
      seller: "Продать",
    },
    addressing: {
      formal: "На вы",
      informal: "На ты",
    },
    tone: {
      friendly: "дружелюбно",
      business: "по-деловому",
    },
    test: "Проверить {{name}}",
    example: {
      messages: [
        {
          from: "client",
          text: "Сколько стоит маникюр с покрытием?",
        },
        {
          from: "agent",
          text: "2 500 ₽, займёт около полутора часов.\nПокрытие держится до 3 недель. Записать вас на ближайшие дни?",
        },
        {
          from: "client",
          text: "Дороговато…",
        },
        {
          from: "agent",
          text: "Понимаю. В цену входит гарантия 7 дней: если покрытие сколется — поправим бесплатно. И мы в 3 минутах от метро.\nЗавтра есть окно в 19:00 — подойдёт?",
        },
        {
          from: "client",
          text: "Да, давайте",
        },
      ],
      typing: "печатает…",
      online: "онлайн",
      captionLive: "Это живой ответ {{name}} по вашим настройкам",
      captionLoading: "Подключаемся к {{name}}…",
      captionFallback: "Пример диалога с ИИ-агентом",
    },
    liveQuestions: {
      booking: [
        "Здравствуйте! Какие у вас есть услуги?",
        "Хочу записаться. Когда ближайшее свободное время?",
      ],
      bid_collector: [
        "Здравствуйте! Чем вы можете помочь?",
        "Интересно. Как оставить заявку?",
      ],
      consultant: [
        "Здравствуйте! Расскажите, чем вы занимаетесь?",
        "А что посоветуете выбрать новичку?",
      ],
      seller: [
        "Здравствуйте! Сколько у вас стоят услуги?",
        "Дороговато… Почему стоит выбрать именно вас?",
      ],
    },
  },
  exit: {
    title:
      "Вы уверены, что хотите завершить процесс создания тестового агента?",
    description:
      "Введённые данные не сохранятся. Агента можно будет создать позже в разделе «AI-агенты».",
    confirm: "Да",
    cancel: "Нет",
  },
  close: "Закрыть",
  errorsExtra: {
    busy: "Предыдущий шаг ещё выполняется. Подождите немного и повторите",
    invalidSite:
      "Проверьте адрес сайта: нужен публичный адрес вида example.com",
    generator:
      "Сервис генерации временно недоступен. Повторите — уже собранные данные сохранены",
    stale: "Данные изменились во время настройки. Повторите создание агента",
    timeout:
      "Настройка заняла больше времени, чем обычно. Повторите — выполненные шаги не будут повторяться",
    generic: "Что-то пошло не так. Попробуйте ещё раз",
  },
  channelNames: {
    telegram_premium: "Telegram Premium",
    telegram_personal: "Telegram Personal",
    facebook_messenger: "Facebook Messenger",
    instagram_official: "Instagram Business",
    whatsapp_official: "WhatsApp Business",
    max: "Max",
    jivo_provider: "Jivo Provider",
    vk_community: "VK Сообщество",
    telegram_bot: "Telegram Bot",
  },
};

const en: typeof ru = {
  dialogTitle: "Create an AI agent",
  progress: "Step {{current}} of {{total}}",
  optional: "optional",
  next: "Next",
  back: "Back",
  retry: "Try again",
  validation: {
    required: "Fill in this field",
    tooLong: "The text is too long",
  },
  errors: {
    generic: "Something went wrong. Please try again",
  },
  welcome: {
    title: "Welcome! 👋",
    description:
      "Create an AI agent in just 4 simple steps. In a couple of minutes it will answer your first customer",
    trial: "<b>7-day trial</b> and <b>150 dialogs</b>!",
    cta: "Create agent",
  },
  basics: {
    title: "Create an agent",
    description: "Enter a name and the main task",
    nameLabel: "Agent name",
    namePlaceholder: "Alina",
    typeLabel: "Agent type",
    types: {
      chat: "Chatbot",
      calls: "Calls",
    },
    soon: "Soon",
    taskLabel: "Main task",
    taskHint: "You can choose several — the first one is the main one",
    tasks: {
      booking: "Book customers",
      bid_collector: "Collect leads",
      consultant: "Answer questions",
      seller: "Sell",
    },
    preview: {
      namePlaceholder: "Agent name",
      descriptionPlaceholder:
        "The description will appear here once you fill in the field.",
      tasks: {
        booking:
          "Books customers for services: finds a convenient time and clarifies the details.",
        bid_collector:
          "Finds out what the customer needs and collects contacts for a request.",
        consultant:
          "Answers customer questions and helps choose the right option.",
        seller: "Presents the offer and leads the customer to a purchase.",
      },
    },
    validation: {
      taskRequired: "Choose the main task",
    },
  },
  site: {
    title: "Let's start with your website",
    description:
      "Share a link and we'll find your services, prices and contacts",
    siteUrlLabel: "Company website",
    noSite: "I don't have a website",
    submit: "Study website",
    toneLabel: "Tone",
    tone: {
      business: "Business",
      friendly: "Friendly",
    },
    addressingLabel: "Addressing",
    addressing: {
      formal: "Always formal",
      informal: "Always informal",
    },
    languageLabel: "Response language",
    language: {
      client_language: "Replies in the customer's language",
      ru: "Always in Russian",
      en: "Always in English",
    },
    validation: {
      invalidUrl: "Check the website address",
    },
  },
  preview: {
    companyPlaceholder: "Your company",
    goal: "My goal",
    goalPlaceholder: "The goal will be here",
    about: "About the company",
    aboutPlaceholder: "Information about your company will be here",
    addressing: "Addressing",
    tone: {
      friendly: "Friendly tone",
      business: "Business tone",
    },
    addressingChip: {
      formal: "Addresses formally",
      informal: "Addresses informally",
    },
  },
  business: {
    title: "Company information",
    description:
      "Check and correct: the agent will answer only based on this data",
    siteWarning:
      "We couldn't fully study the website, please fill in the details manually",
    aboutCompanyLabel: "About the company",
    aboutCompanyPlaceholder:
      "Beauty salon near the metro: manicure, pedicure and brows",
    goodsLabel: "Services and prices",
    goodsPlaceholder: "Gel manicure — $15, 1.5 hours",
    faqLabel: "Frequently asked questions",
    faqPlaceholder: "Can I book in the evening? — Yes, we're open until 10 pm",
    benefitsLabel: "Benefits",
    benefitsPlaceholder: "7-day warranty on coating, experienced specialists",
  },
  knowledge: {
    title: "What the agent knows:",
    items: {
      about: "What you do",
      goods: "Services and prices",
      faq: "Frequently asked questions",
      benefits: "Benefits",
    },
    readiness: "Knowledge base readiness",
    hint: "The more the agent knows, the less often it calls a manager",
  },
  agent: {
    aimTemplates: {
      booking:
        "Book customers for services: find a convenient time and clarify the booking details",
      consultant: "Answer customer questions and help choose the right option",
      bid_collector:
        "Find out what the customer needs and collect their contacts for a request",
      seller:
        "Identify the customer's need, present the offer and lead to a purchase",
      estimator:
        "Collect the parameters needed for a cost estimate and explain how it works",
    },
  },
  channels: {
    title: "Where do customers message you?",
    description:
      "We'll connect these channels after the test, you can choose several",
    agent: "Your AI agent",
    emptyPreview: "Choose channels",
    submit: "Create agent",
  },
  processing: {
    site: {
      hints: [
        "Finding goods, services and prices…",
        "Reading what the company does…",
        "Preparing the business description…",
      ],
    },
    complete: {
      hints: [
        "Studying the website pages…",
        "Writing instructions for the agent…",
        "Setting up the communication style…",
        "Checking the result…",
        "Almost done…",
      ],
    },
  },
  done: {
    title: "Your agent is ready!",
    description:
      "Message it as a customer and see how it replies. You can adjust it at any time",
    summary: {
      knows: "Knows",
      knowsSite: "Website {{host}}",
      knowsProfile: "Company details",
      goal: "Goal",
      channel: "Channel",
      noChannel: "Connect after the test",
      style: "Communication style",
    },
    goals: {
      booking: "Book an appointment",
      bid_collector: "Collect a lead",
      consultant: "Answer questions",
      seller: "Make a sale",
    },
    addressing: {
      formal: "Formal",
      informal: "Informal",
    },
    tone: {
      friendly: "friendly",
      business: "business-like",
    },
    test: "Test {{name}}",
    example: {
      messages: [
        {
          from: "client",
          text: "How much is a gel manicure?",
        },
        {
          from: "agent",
          text: "$30, it takes about an hour and a half.\nThe coating lasts up to 3 weeks. Shall I book you for the coming days?",
        },
        {
          from: "client",
          text: "A bit expensive…",
        },
        {
          from: "agent",
          text: "I understand. The price includes a 7-day warranty: if the coating chips, we'll fix it for free. And we're 3 minutes from the metro.\nThere's a slot tomorrow at 7 pm — does that work?",
        },
        {
          from: "client",
          text: "Yes, let's do it",
        },
      ],
      typing: "typing…",
      online: "online",
      captionLive: "This is a live reply from {{name}} with your settings",
      captionLoading: "Connecting to {{name}}…",
      captionFallback: "Example of a dialog with an AI agent",
    },
    liveQuestions: {
      booking: [
        "Hi! What services do you offer?",
        "I'd like to book. When is the nearest free slot?",
      ],
      bid_collector: [
        "Hi! How can you help me?",
        "Interesting. How do I leave a request?",
      ],
      consultant: [
        "Hi! Tell me what you do?",
        "What would you recommend for a beginner?",
      ],
      seller: [
        "Hi! How much do your services cost?",
        "A bit pricey… Why should I choose you?",
      ],
    },
  },
  exit: {
    title: "Are you sure you want to stop creating the test agent?",
    description:
      "Your entries won’t be saved. You can create an agent later in the “AI agents” section.",
    confirm: "Yes",
    cancel: "No",
  },
  close: "Close",
  errorsExtra: {
    busy: "The previous step is still running. Wait a moment and try again",
    invalidSite:
      "Check the website address: use a public address like example.com",
    generator:
      "The generation service is temporarily unavailable. Try again — collected data is saved",
    stale: "The data changed during setup. Create the agent again",
    timeout:
      "Setup took longer than usual. Try again — completed steps will not be repeated",
    generic: "Something went wrong. Please try again",
  },
  channelNames: {
    telegram_premium: "Telegram Premium",
    telegram_personal: "Telegram Personal",
    facebook_messenger: "Facebook Messenger",
    instagram_official: "Instagram Business",
    whatsapp_official: "WhatsApp Business",
    max: "Max",
    jivo_provider: "Jivo Provider",
    vk_community: "VK Community",
    telegram_bot: "Telegram Bot",
  },
};

export const onboardingTranslations = { ru, en } as const;
