const ru = {
  loading: "Загружаем приглашение…",
  loadErrorTitle: "Не удалось открыть приглашение",
  loadErrorDescription: "Проверьте соединение и попробуйте ещё раз.",
  retry: "Повторить",
  invalidTitle: "Приглашение не найдено",
  invalidDescription: "Проверьте ссылку или попросите отправить новую.",
  title: "Вас пригласили в пространство",
  description:
    "Присоединитесь к «{{workspace}}», чтобы работать вместе с командой.",
  invitedBy: "{{name}} приглашает вас работать вместе.",
  membersCount_one: "{{count}} участник",
  membersCount_few: "{{count}} участника",
  membersCount_many: "{{count}} участников",
  membersCount_other: "{{count}} участника",
  role: "Ваша роль: {{role}}",
  roles: {
    admin: "администратор",
    manager: "менеджер",
    reader: "просмотр",
    member: "участник",
  },
  confirm: "Принять",
  decline: "Отклонить",
  confirming: "Принимаем…",
  declining: "Отклоняем…",
  actionError: "Не удалось выполнить действие. Попробуйте ещё раз.",
  emailMismatchTitle: "Приглашение для другого аккаунта",
  emailMismatchDescription:
    "Это приглашение отправлено на {{invitedEmail}}, а вы вошли как {{currentEmail}}. Войдите с нужным адресом, чтобы продолжить.",
  switchAccount: "Войти с другим адресом",
  switchingAccount: "Выходим…",
  sessionErrorTitle: "Не удалось проверить сеанс",
  sessionErrorDescription: "Проверьте соединение и попробуйте ещё раз.",
  declinedTitle: "Приглашение отклонено",
  declinedDescription:
    "Если передумаете — попросите отправить новое приглашение.",
  unavailableTitle: "Приглашение недействительно",
  unavailableDescription:
    "Срок действия истёк, приглашение отозвали или его уже приняли. Попросите администратора отправить новое.",
  toApp: "Перейти в кабинет",
} as const;

const en = {
  loading: "Loading invitation…",
  loadErrorTitle: "Could not open the invitation",
  loadErrorDescription: "Check your connection and try again.",
  retry: "Try again",
  invalidTitle: "Invitation not found",
  invalidDescription: "Check the link or ask for a new invitation.",
  title: "You have been invited to a workspace",
  description: "Join {{workspace}} to work with the team.",
  invitedBy: "{{name}} invites you to work together.",
  membersCount_one: "{{count}} member",
  membersCount_few: "{{count}} members",
  membersCount_many: "{{count}} members",
  membersCount_other: "{{count}} members",
  role: "Your role: {{role}}",
  roles: {
    admin: "admin",
    manager: "manager",
    reader: "viewer",
    member: "member",
  },
  confirm: "Accept",
  decline: "Decline",
  confirming: "Accepting…",
  declining: "Declining…",
  actionError: "Could not complete the action. Try again.",
  emailMismatchTitle: "Invitation for another account",
  emailMismatchDescription:
    "This invitation was sent to {{invitedEmail}}, but you are signed in as {{currentEmail}}. Sign in with the invited address to continue.",
  switchAccount: "Sign in with another email",
  switchingAccount: "Signing out…",
  sessionErrorTitle: "Could not check your session",
  sessionErrorDescription: "Check your connection and try again.",
  declinedTitle: "Invitation declined",
  declinedDescription: "If you change your mind, ask for a new invitation.",
  unavailableTitle: "The invitation is not valid",
  unavailableDescription:
    "It has expired, was revoked or has already been accepted. Ask the admin to send a new one.",
  toApp: "Go to the cabinet",
} satisfies {
  [Section in keyof typeof ru]: (typeof ru)[Section] extends object
    ? Record<keyof (typeof ru)[Section], string>
    : string;
};

export const invitationsTranslations = { ru, en } as const;
