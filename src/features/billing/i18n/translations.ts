const ru = {
  page: {
    title: "Биллинг",
  },
  actions: {
    back: "Назад",
    close: "Закрыть",
    submitRequest: "Отправить заявку",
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
    assistance: {
      placeholders: {
        question: "Опишите задачу или вопрос",
        phone: "Номер телефона для связи (необязательно)",
      },
    },
    invoice: {
      placeholders: {
        email: "Email для счёта",
        telegram: "Telegram для связи (необязательно)",
        phone: "Номер телефона для связи",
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
  },
  history: {
    title: "История платежей",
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
    assistance: {
      placeholders: {
        question: "Describe your task or question",
        phone: "Contact phone number (optional)",
      },
    },
    invoice: {
      placeholders: {
        email: "Billing email",
        telegram: "Telegram contact (optional)",
        phone: "Contact phone number",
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
  },
  history: {
    title: "Payment history",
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
