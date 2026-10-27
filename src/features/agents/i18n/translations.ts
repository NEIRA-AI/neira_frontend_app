const ru = {
  title: "AI-Агенты",
  totalCount: "Всего агентов: {{count}}",
  activeCount: "Активные агенты: {{count}}",
  createAgent: "Создать агента",
  creationUnavailable: "Создание агентов появится на следующем этапе",
  emptyTitle: "Создайте первого AI-агента",
  emptyDescription:
    "Настройте агента, который будет отвечать на вопросы клиентов, использовать вашу базу знаний и работать в подключённых каналах.",
  emptyBenefitOne: "Отвечает на сообщения 24/7",
  emptyBenefitTwo: "Обрабатывает множество чатов",
  emptyBenefitThree: "Собирает аналитику диалогов",
} as const;

const en = {
  title: "AI Agents",
  totalCount: "Total agents: {{count}}",
  activeCount: "Active agents: {{count}}",
  createAgent: "Create agent",
  creationUnavailable: "Agent creation will be available in the next stage",
  emptyTitle: "Create your first AI agent",
  emptyDescription:
    "Set up an agent to answer customer questions, use your knowledge base, and work in connected channels.",
  emptyBenefitOne: "Responds to messages 24/7",
  emptyBenefitTwo: "Handles many chats",
  emptyBenefitThree: "Collects conversation analytics",
} satisfies Record<keyof typeof ru, string>;

export const agentsTranslations = { ru, en } as const;
