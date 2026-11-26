const ru = {
  page: {
    title: "Биллинг",
  },
  actions: {
    back: "Назад",
    close: "Закрыть",
    retry: "Повторить",
    submitRequest: "Отправить заявку",
    submitting: "Отправка…",
  },
  units: {
    contacts_one: "контакт",
    contacts_few: "контакта",
    contacts_many: "контактов",
    contacts_other: "контакта",
    days_one: "{{count}} день",
    days_few: "{{count}} дня",
    days_many: "{{count}} дней",
    days_other: "{{count}} дня",
  },
  agentsPaused: {
    title: "Работа агентов приостановлена",
    description: "Чтобы возобновить работу агентов, пополните баланс контактов",
  },
  balance: {
    current: "Текущий остаток",
    outOfContacts_one: "из {{count}} контакта",
    outOfContacts_few: "из {{count}} контактов",
    outOfContacts_many: "из {{count}} контактов",
    outOfContacts_other: "из {{count}} контакта",
    activeUntil: "Активны до",
    expiredAt: "Срок действия истёк",
    warnings: {
      almostUsed: "План почти израсходован",
      exhausted: "Лимит исчерпан",
    },
  },
  builder: {
    title: "Соберите свой тариф",
    pricingTable: "Таблица цен",
    contacts: {
      label: "Количество контактов",
      definitionAria: "Что считается контактом",
      definitionTerm: "Контакт",
      definition:
        " — любой диалог, на который ответила Neira, если с ним не было взаимодействия в последние 5 календарных дней. Контакт списывается в момент первого ответа и остаётся активным 5 дней — даже если переписка продолжается. На 6-й день при продолжении общения будет списан новый контакт.",
      pricePerContact: "Цена за 1 контакт:",
      minimum_one: "Введите от {{count}} контакта",
      minimum_few: "Введите от {{count}} контактов",
      minimum_many: "Введите от {{count}} контактов",
      minimum_other: "Введите от {{count}} контакта",
    },
    period: {
      label: "Срок действия",
      base_one: "Базовый: {{count}} день",
      base_few: "Базовый: {{count}} дня",
      base_many: "Базовый: {{count}} дней",
      base_other: "Базовый: {{count}} дня",
    },
    summary: {
      contactsCost: "Стоимость контактов:",
      extensionFee: "Продление срока:",
      activeUntil: "Контакты будут активны до:",
    },
    total: "Итого:",
    buyContacts: "Купить контакты",
  },
  helpBanner: {
    title: "Нужна помощь?",
    description:
      "Наша команда реализует самый сложный сценарий, чтобы автоматизация окупалась.",
    action: "Оставить заявку",
  },
  helpRequest: {
    title: "Нужна помощь?",
    description:
      "Оставьте заявку — наша команда поможет реализовать сложный сценарий автоматизации",
    afterSubmit:
      "После отправки заявки наш менеджер свяжется с вами и уточнит детали",
  },
  forms: {
    common: {
      hints: {
        phone: "Цифры и символы + ( ) -, например +7(999) 999-99-99",
      },
      validation: {
        phoneRequired: "Укажите номер телефона",
        phoneCharacters: "Допустимы только цифры и символы + ( ) -",
        phoneComplete: "Введите полный номер телефона",
      },
      unsupportedCharacter: "Этот символ не поддерживается. {{hint}}",
      success: "Заявка отправлена. Менеджер свяжется с вами.",
      submitError: "Не удалось отправить заявку",
    },
    assistance: {
      hints: {
        question: "Опишите задачу или вопрос",
      },
      placeholders: {
        question: "Опишите задачу или вопрос",
        phone: "Номер телефона для связи (необязательно)",
      },
      validation: {
        questionMin: "Опишите задачу подробнее",
        questionMax: "Слишком длинный текст",
      },
    },
    invoice: {
      hints: {
        email: "Латиница, цифры и символы @ . _ % + -",
        telegram: "Латиница, цифры, _ и @ в начале (необязательно)",
      },
      placeholders: {
        email: "Email для счёта",
        telegram: "Telegram для связи (необязательно)",
        phone: "Номер телефона для связи",
      },
      validation: {
        emailRequired: "Укажите email",
        emailInvalid: "Некорректный email",
        telegramInvalid:
          "Некорректный Telegram (латиница, цифры, _, от 5 символов)",
      },
    },
  },
  paymentMethod: {
    title: "Выберите способ оплаты",
    providers: {
      yoomoney: {
        name: "Юмани",
        description: "🇷🇺 Оплата для РФ",
      },
      robokassa: {
        name: "Robokassa",
        description: "🌐 Оплата для иностранных карт",
      },
    },
    invoice: {
      action: "Оплата по инвойсу",
      title: "Оплата по инвойсу",
      description:
        "Оставьте заявку, и мы подготовим счёт и отправим его для совершения платежа",
      afterSubmit:
        "После отправки заявки наш менеджер свяжется с вами и уточнит все данные, необходимые для подготовки инвойса",
    },
    errors: {
      noPaymentUrl: "Не удалось получить ссылку на оплату",
      createPayment: "Произошла ошибка при создании платежа",
    },
  },
  paymentStatus: {
    iconAlt: "Статус платежа",
    success: {
      title: "Платёж прошёл успешно",
      description:
        "Контакты уже добавлены на ваш баланс и готовы к использованию.",
    },
    error: {
      title: "Ошибка платежа",
      description: "Что-то пошло не так. Попробуйте ещё раз позже.",
      hint: "Проверьте данные карты или обратитесь в банк",
    },
    pending: {
      title: "Платёж в ожидании",
      description: "Платёж ожидает подтверждения",
      hint: "Это может занять несколько минут. Мы уведомим вас по email",
    },
    details: {
      title: "Детали платежа",
      amount: "Сумма",
      contacts: "Контакты",
      validUntil: "Действительны до:",
    },
  },
  history: {
    title: "История платежей",
    loading: "Загрузка истории платежей",
    loadingMore: "Загрузка следующих платежей",
    loadError: "Не удалось загрузить историю платежей",
    empty: {
      title: "Здесь пока пусто",
      descriptionFirst: "Когда вы впервые пополните контакты,",
      descriptionSecond: "здесь появится история оплат",
    },
    columns: {
      date: "Дата",
      contacts: "Контакты",
      amount: "Сумма",
      status: "Статус",
    },
    statuses: {
      paid: "оплачено",
      processing: "в обработке",
      canceled: "отменён",
      unknown: "неизвестный статус",
    },
    details: {
      title: "Информация о платеже",
      paymentDate: "Дата оплаты",
      duration: "Срок действия",
      paymentId: "ID платежа",
      createdAt: "Дата создания",
      contactsCount: "Количество контактов",
    },
    actions: {
      expand: "Показать детали платежа",
      collapse: "Скрыть детали платежа",
      viewReceipt: "Посмотреть чек",
    },
  },
  pricing: {
    title: "Рассчитать стоимость",
    description:
      "Цена за контакт снижается с ростом объёма. Укажите количество контактов, чтобы увидеть итоговую стоимость. Чем больше объём, тем ниже цена за контакт.",
    custom: {
      title: "Нужен большой объём или безлимитный сценарий?",
      description: "Подберём индивидуальные условия и поможем с запуском.",
      action: "Обсудить тариф",
    },
    columns: {
      contacts: "Количество контактов",
      pricePerContact: "Цена за 1 контакт",
      total: "Итоговая стоимость",
    },
    fromAmount: "от {{amount}}",
  },
  preview: {
    title: "Биллинг превью",
    label: "UI-превью",
    notice: "Демонстрационные данные",
    states: "Состояния превью",
    balance: "Баланс",
    history: "История",
    outcome: "Результат оплаты",
    formResult: "Результат заявки",
    responseSuccess: "Успех",
    responseError: "Ошибка",
    active: "Активный тариф",
    trial: "Тестовый тариф",
    low: "Мало контактов",
    empty: "Контакты закончились",
    expired: "Срок истёк",
    list: "С платежами",
    emptyHistory: "Пустая",
    loading: "Загрузка",
    errorHistory: "Ошибка загрузки",
    paymentSuccess: "Успешная оплата",
    paymentPending: "Ожидание оплаты",
    paymentError: "Ошибка оплаты",
    openOutcome: "Показать результат оплаты",
    reset: "Сбросить превью",
    more: "Показать ещё",
    invoiceSaved: "Заявка на инвойс сохранена в превью.",
    helpSaved: "Заявка на помощь сохранена в превью.",
    submitError: "Не удалось сохранить заявку. Попробуйте ещё раз.",
    closeStates: "Закрыть состояния превью",
    receipt: "Чек",
    receiptNote: "Демонстрационный чек",
    trialName: "Тестовый тариф",
    packageName: "Пакет контактов",
    paymentIdCopy: "Скопировать ID платежа",
    copied: "ID скопирован",
    backToBilling: "Вернуться в биллинг",
  },
} as const;

const en = {
  page: {
    title: "Billing",
  },
  actions: {
    back: "Back",
    close: "Close",
    retry: "Try again",
    submitRequest: "Submit request",
    submitting: "Submitting…",
  },
  units: {
    contacts_one: "contact",
    contacts_few: "contacts",
    contacts_many: "contacts",
    contacts_other: "contacts",
    days_one: "{{count}} day",
    days_few: "{{count}} days",
    days_many: "{{count}} days",
    days_other: "{{count}} days",
  },
  agentsPaused: {
    title: "Agents are paused",
    description: "Top up your contact balance to resume agent activity",
  },
  balance: {
    current: "Current balance",
    outOfContacts_one: "of {{count}} contact",
    outOfContacts_few: "of {{count}} contacts",
    outOfContacts_many: "of {{count}} contacts",
    outOfContacts_other: "of {{count}} contacts",
    activeUntil: "Active until",
    expiredAt: "Expired on",
    warnings: {
      almostUsed: "Plan is almost used up",
      exhausted: "Limit reached",
    },
  },
  builder: {
    title: "Build your plan",
    pricingTable: "Pricing table",
    contacts: {
      label: "Number of contacts",
      definitionAria: "What counts as a contact",
      definitionTerm: "Contact",
      definition:
        " — any conversation that Neira replied to if there was no interaction with it during the previous 5 calendar days. A contact is charged on the first reply and remains active for 5 days, even if the conversation continues. If the conversation continues on day 6, a new contact is charged.",
      pricePerContact: "Price per contact:",
      minimum_one: "Enter at least {{count}} contact",
      minimum_few: "Enter at least {{count}} contacts",
      minimum_many: "Enter at least {{count}} contacts",
      minimum_other: "Enter at least {{count}} contacts",
    },
    period: {
      label: "Validity period",
      base_one: "Base: {{count}} day",
      base_few: "Base: {{count}} days",
      base_many: "Base: {{count}} days",
      base_other: "Base: {{count}} days",
    },
    summary: {
      contactsCost: "Contact cost:",
      extensionFee: "Extension fee:",
      activeUntil: "Contacts will be active until:",
    },
    total: "Total:",
    buyContacts: "Buy contacts",
  },
  helpBanner: {
    title: "Need help?",
    description:
      "Our team will implement even the most complex scenario so your automation pays off.",
    action: "Submit a request",
  },
  helpRequest: {
    title: "Need help?",
    description:
      "Submit a request and our team will help implement a complex automation scenario",
    afterSubmit:
      "After you submit the request, our manager will contact you to clarify the details",
  },
  forms: {
    common: {
      hints: {
        phone: "Digits and the symbols + ( ) -, for example +1 (555) 555-5555",
      },
      validation: {
        phoneRequired: "Enter a phone number",
        phoneCharacters: "Only digits and the symbols + ( ) - are allowed",
        phoneComplete: "Enter a complete phone number",
      },
      unsupportedCharacter: "This character is not supported. {{hint}}",
      success: "Request submitted. A manager will contact you.",
      submitError: "Failed to submit the request",
    },
    assistance: {
      hints: {
        question: "Describe your task or question",
      },
      placeholders: {
        question: "Describe your task or question",
        phone: "Contact phone number (optional)",
      },
      validation: {
        questionMin: "Describe the task in more detail",
        questionMax: "The text is too long",
      },
    },
    invoice: {
      hints: {
        email: "Latin letters, digits, and the symbols @ . _ % + -",
        telegram:
          "Latin letters, digits, _, and an optional @ at the beginning",
      },
      placeholders: {
        email: "Billing email",
        telegram: "Telegram contact (optional)",
        phone: "Contact phone number",
      },
      validation: {
        emailRequired: "Enter an email address",
        emailInvalid: "Invalid email address",
        telegramInvalid:
          "Invalid Telegram username (Latin letters, digits, _, at least 5 characters)",
      },
    },
  },
  paymentMethod: {
    title: "Choose a payment method",
    providers: {
      yoomoney: {
        name: "YooMoney",
        description: "🇷🇺 Payments in Russia",
      },
      robokassa: {
        name: "Robokassa",
        description: "🌐 Payments with international cards",
      },
    },
    invoice: {
      action: "Pay by invoice",
      title: "Pay by invoice",
      description:
        "Submit a request and we will prepare and send an invoice for payment",
      afterSubmit:
        "After you submit the request, our manager will contact you to collect the details needed to prepare the invoice",
    },
    errors: {
      noPaymentUrl: "Failed to get the payment link",
      createPayment: "An error occurred while creating the payment",
    },
  },
  paymentStatus: {
    iconAlt: "Payment status",
    success: {
      title: "Payment successful",
      description:
        "The contacts have been added to your balance and are ready to use.",
    },
    error: {
      title: "Payment error",
      description: "Something went wrong. Please try again later.",
      hint: "Check your card details or contact your bank",
    },
    pending: {
      title: "Payment pending",
      description: "The payment is awaiting confirmation",
      hint: "This may take a few minutes. We will notify you by email",
    },
    details: {
      title: "Payment details",
      amount: "Amount",
      contacts: "Contacts",
      validUntil: "Valid until:",
    },
  },
  history: {
    title: "Payment history",
    loading: "Loading payment history",
    loadingMore: "Loading more payments",
    loadError: "Failed to load payment history",
    empty: {
      title: "Nothing here yet",
      descriptionFirst: "Once you top up your contacts for the first time,",
      descriptionSecond: "your payment history will appear here",
    },
    columns: {
      date: "Date",
      contacts: "Contacts",
      amount: "Amount",
      status: "Status",
    },
    statuses: {
      paid: "paid",
      processing: "processing",
      canceled: "canceled",
      unknown: "unknown status",
    },
    details: {
      title: "Payment information",
      paymentDate: "Payment date",
      duration: "Validity period",
      paymentId: "Payment ID",
      createdAt: "Created at",
      contactsCount: "Number of contacts",
    },
    actions: {
      expand: "Show payment details",
      collapse: "Hide payment details",
      viewReceipt: "View receipt",
    },
  },
  pricing: {
    title: "Calculate price",
    description:
      "The price per contact decreases as volume grows. Enter the number of contacts to see the total price. The larger the volume, the lower the price per contact.",
    custom: {
      title: "Need a large volume or an unlimited plan?",
      description: "We will tailor the terms and help you launch.",
      action: "Discuss a plan",
    },
    columns: {
      contacts: "Number of contacts",
      pricePerContact: "Price per contact",
      total: "Total price",
    },
    fromAmount: "from {{amount}}",
  },
  preview: {
    title: "Billing preview",
    label: "UI preview",
    notice: "Demo data",
    states: "Preview states",
    balance: "Balance",
    history: "History",
    outcome: "Payment result",
    formResult: "Request result",
    responseSuccess: "Success",
    responseError: "Error",
    active: "Active package",
    trial: "Trial package",
    low: "Low balance",
    empty: "No contacts left",
    expired: "Expired",
    list: "With payments",
    emptyHistory: "Empty",
    loading: "Loading",
    errorHistory: "Loading error",
    paymentSuccess: "Successful payment",
    paymentPending: "Pending payment",
    paymentError: "Payment error",
    openOutcome: "Show payment result",
    reset: "Reset preview",
    more: "Show more",
    invoiceSaved: "Invoice request saved in the preview.",
    helpSaved: "Help request saved in the preview.",
    submitError: "Could not save the request. Try again.",
    closeStates: "Close preview states",
    receipt: "Receipt",
    receiptNote: "Demo receipt",
    trialName: "Trial package",
    packageName: "Contact package",
    paymentIdCopy: "Copy payment ID",
    copied: "ID copied",
    backToBilling: "Back to billing",
  },
} as const;

export const billingPreviewTranslations = { ru, en } as const;
