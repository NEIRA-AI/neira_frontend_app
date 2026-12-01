const ru = {
  page: {
    title: "Биллинг",
  },
  actions: {
    back: "Назад",
    close: "Закрыть",
    submitRequest: "Отправить заявку",
    retry: "Повторить",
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
  balance: {
    current: "Текущий остаток",
    activeUntil: "Активны до",
    packageName: "Пакет контактов",
    outOf: "из {{total}}",
    expiredAt: "Срок действия истёк",
    loadError: "Не удалось загрузить баланс",
  },
  trial: {
    description: "{{contacts}} на {{duration}} бесплатно",
    activate: "Активировать пробный период",
    activating: "Активация…",
    error: "Не удалось активировать пробный период. Попробуйте ещё раз.",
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
      maximum: "Введите не более {{limit}} контактов",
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
    quoting: "Рассчитываем…",
    quoteError: "Не удалось рассчитать стоимость. Попробуйте ещё раз.",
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
    assistance: {
      placeholders: {
        question: "Опишите задачу или вопрос",
        phone: "Номер телефона для связи (необязательно)",
      },
    },
    invoice: {
      submitting: "Отправляем заявку…",
      failed: "Не удалось подтвердить отправку заявки. Попробуйте ещё раз.",
      conflict: "Не удалось повторить заявку. Отправьте форму ещё раз.",
      success: "Заявка на счёт отправлена",
      dismissNotice: "Закрыть уведомление",
      validation: {
        emailRequired: "Укажите email",
        emailInvalid: "Введите корректный email",
        telegramInvalid:
          "Введите имя пользователя Telegram от 5 до 32 символов",
        phoneRequired: "Укажите номер телефона",
        phoneInvalid: "Введите номер телефона из 10–15 цифр",
      },
      placeholders: {
        email: "Email для счёта",
        telegram: "Telegram для связи (необязательно)",
        phone: "Номер телефона для связи",
      },
    },
  },
  paymentMethod: {
    title: "Выберите способ оплаты",
    loading: "Создание платежа",
    error: "Не удалось получить ссылку на оплату.",
    providers: {
      yookassa: {
        name: "ЮKassa",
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
  },
  paymentStatus: {
    loading: {
      title: "Проверяем платёж",
      description: "Запрашиваем актуальный статус платежа.",
    },
    loadError: {
      title: "Не удалось проверить платёж",
      description: "Попробуйте обновить статус.",
    },
    pending: {
      title: "Платёж в ожидании",
      description: "Ожидаем подтверждение оплаты от {{provider}}.",
    },
    waiting_for_capture: {
      title: "Платёж ожидает списания",
      description:
        "Платёж авторизован. Контакты появятся после завершения оплаты.",
    },
    succeeded: {
      title: "Платёж прошёл успешно",
      description: "Контакты добавлены на баланс.",
    },
    canceled: {
      title: "Платёж отменён",
      description: "Контакты по этому платежу не начислены.",
    },
    creation_unconfirmed: {
      title: "Платёж требует проверки",
      description:
        "Не удалось подтвердить создание платежа. Проверьте статус позже.",
    },
    robokassaIncomplete:
      "Вы вернулись из Робокассы до подтверждения оплаты. Статус платежа можно проверить позже.",
    details: {
      title: "Детали платежа",
      provider: "Способ оплаты",
      amount: "Сумма",
      contacts: "Контакты",
      validUntil: "Активны до",
    },
    continue: "Перейти к оплате",
    refresh: "Обновить статус",
  },
  returnWorkspace: {
    title: "Статус платежа",
    different: "Платёж относится к рабочему пространству «{{workspace}}».",
    unavailable:
      "Не удалось открыть этот платёж в текущем рабочем пространстве.",
    switch: "Перейти в пространство",
  },
  history: {
    title: "История платежей",
    loading: "Загрузка истории платежей",
    error: "Не удалось загрузить историю платежей",
    more: "Показать ещё",
    details: "Показать детали платежа",
    statuses: {
      pending: "в ожидании",
      waiting_for_capture: "ожидает списания",
      succeeded: "оплачено",
      canceled: "отменён",
      creation_unconfirmed: "требует проверки",
    },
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
} as const;

type TranslationShape<T> = {
  [Key in keyof T]: T[Key] extends string ? string : TranslationShape<T[Key]>;
};
type BillingTranslations = TranslationShape<typeof ru>;

const en = {
  page: {
    title: "Billing",
  },
  actions: {
    back: "Back",
    close: "Close",
    submitRequest: "Submit request",
    retry: "Try again",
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
  balance: {
    current: "Current balance",
    activeUntil: "Active until",
    packageName: "Contact package",
    outOf: "of {{total}}",
    expiredAt: "Expired",
    loadError: "Could not load the balance",
  },
  trial: {
    description: "{{contacts}} free for {{duration}}",
    activate: "Activate free trial",
    activating: "Activating…",
    error: "Could not activate the free trial. Try again.",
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
      maximum: "Enter at most {{limit}} contacts",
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
    quoting: "Calculating…",
    quoteError: "Could not calculate the price. Try again.",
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
    assistance: {
      placeholders: {
        question: "Describe your task or question",
        phone: "Contact phone number (optional)",
      },
    },
    invoice: {
      submitting: "Submitting request…",
      failed: "Could not confirm submission. Please try again.",
      conflict: "Could not retry this request. Please submit the form again.",
      success: "Invoice request submitted",
      dismissNotice: "Dismiss notification",
      validation: {
        emailRequired: "Enter an email address",
        emailInvalid: "Enter a valid email address",
        telegramInvalid: "Enter a Telegram username of 5 to 32 characters",
        phoneRequired: "Enter a phone number",
        phoneInvalid: "Enter a phone number with 10 to 15 digits",
      },
      placeholders: {
        email: "Billing email",
        telegram: "Telegram contact (optional)",
        phone: "Contact phone number",
      },
    },
  },
  paymentMethod: {
    title: "Choose a payment method",
    loading: "Creating payment",
    error: "Could not get the payment link.",
    providers: {
      yookassa: {
        name: "YooKassa",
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
  },
  paymentStatus: {
    loading: {
      title: "Checking payment",
      description: "Getting the latest payment status.",
    },
    loadError: {
      title: "Could not check payment",
      description: "Try refreshing the payment status.",
    },
    pending: {
      title: "Payment pending",
      description: "Waiting for {{provider}} to confirm the payment.",
    },
    waiting_for_capture: {
      title: "Payment awaiting capture",
      description:
        "The payment has been authorized. Contacts will appear once payment is complete.",
    },
    succeeded: {
      title: "Payment succeeded",
      description: "Contacts have been added to your balance.",
    },
    canceled: {
      title: "Payment canceled",
      description: "No contacts were credited for this payment.",
    },
    creation_unconfirmed: {
      title: "Payment under review",
      description:
        "We could not confirm that the payment was created. Check the status again later.",
    },
    robokassaIncomplete:
      "You returned from Robokassa before payment was confirmed. You can check the status again later.",
    details: {
      title: "Payment details",
      provider: "Payment method",
      amount: "Amount",
      contacts: "Contacts",
      validUntil: "Active until",
    },
    continue: "Continue to payment",
    refresh: "Refresh status",
  },
  returnWorkspace: {
    title: "Payment status",
    different: "This payment belongs to the workspace “{{workspace}}”.",
    unavailable: "This payment could not be opened in the current workspace.",
    switch: "Switch workspace",
  },
  history: {
    title: "Payment history",
    loading: "Loading payment history",
    error: "Could not load payment history",
    more: "Show more",
    details: "Show payment details",
    statuses: {
      pending: "pending",
      waiting_for_capture: "awaiting capture",
      succeeded: "paid",
      canceled: "canceled",
      creation_unconfirmed: "under review",
    },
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
} satisfies BillingTranslations;

export const billingTranslations = { ru, en } as const;
