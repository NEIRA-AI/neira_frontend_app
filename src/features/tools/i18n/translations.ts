const ru = {
  title: "Инструменты",
  description: "Интеграции рабочего пространства и возможности для агентов.",
  actionsCount: "Действий: {{count}}",
  viewDetails: "Подробнее об инструменте «{{name}}»",
  loading: "Загружаем инструменты…",
  loadError: "Не удалось загрузить инструменты. Попробуйте ещё раз.",
  retry: "Повторить",
  empty: "Доступных инструментов пока нет.",
  close: "Закрыть панель",
  agentTitle: "Инструменты",
  add: "Добавить",
  addTitle: "Добавить инструмент",
  addDescription: "Выберите инструмент, чтобы добавить его действия к агенту.",
  added: "Добавлен",
  addTool: "Добавить «{{name}}»",
  enabledCount: "Включено: {{enabled}} из {{total}}",
  activeActions: "Действия: {{enabled}} из {{total}} включены",
  disabledGroup: "Отключён",
  emptyAgent:
    "Инструментов пока нет. Добавьте первый, чтобы расширить возможности агента.",
  edit: "Настроить «{{name}}»",
  toggle: "Включить инструмент «{{name}}»",
  toggleAction: "Включить действие «{{name}}»",
  actionsTitle: "Действия",
  copyActionName: "Скопировать {{name}} для промпта",
  actionNameCopied: "Скопировано",
  actionNameCopyError: "Не удалось скопировать имя действия.",
  deliveryChannels: "Каналы доставки",
  delivery: {
    in_app: "В кабинете",
    email: "Email",
    telegram: "Telegram",
    telegramHint: "В подключённый личный чат получателя",
  },
  testNotification: "Вызов отображается в деталях запуска как пробный.",
  remove: "Удалить из агента",
  save: "Сохранить изменения",
  saving: "Сохраняем…",
  saveError: "Не удалось сохранить инструменты. Попробуйте ещё раз.",
  conflict:
    "Инструменты уже изменены в другой вкладке. Обновите настройки и повторите изменение.",
  refresh: "Обновить настройки",
  unavailable:
    "Этот инструмент пока нельзя подключить. Проверьте его подключение в разделе «Инструменты».",
  catalog: "Открыть каталог инструментов",
  readOnly: "Настраивать инструменты могут владелец и администратор аккаунта.",
  amocrm: {
    account: "Аккаунт amoCRM",
    cancel: "Отмена",
    connect: "Подключить amoCRM",
    connectHint: "Подключите аккаунт с правами администратора amoCRM.",
    connected: "Подключён",
    disconnected: "Не подключён",
    disconnect: "Отключить",
    disconnectConfirm:
      "Отключить обновление сделок для этого рабочего пространства?",
    disconnectError: "Не удалось отключить amoCRM. Попробуйте ещё раз.",
    disconnecting: "Отключаем…",
    impersonation:
      "Подключение amoCRM доступно из личного сеанса владельца или администратора.",
    loadError: "Не удалось проверить подключение amoCRM.",
    loading: "Проверяем подключение…",
    linkDeal: "Привяжите сделку к обращению",
    linkDealHint: "Откройте карточку обращения и укажите ID сделки.",
    mapStages: "Сопоставьте этапы воронки",
    mapStagesHint:
      "Откройте настройки этапа NEIRA и выберите воронку и этап amoCRM.",
    needsReconnect: "Нужно переподключить",
    notConfigured: "Не настроено",
    oauth_blocked:
      "Разрешите всплывающие окна для кабинета и нажмите «Подключить» ещё раз.",
    oauth_cancelled: "Окно авторизации закрыто. Подключение можно повторить.",
    oauth_denied: "Доступ к amoCRM отклонён. Подключение можно повторить.",
    oauth_failed: "Не удалось открыть авторизацию amoCRM. Попробуйте ещё раз.",
    oauth_starting: "Готовим подключение…",
    oauth_waiting:
      "Выберите аккаунт и подтвердите доступ в открывшемся окне amoCRM.",
    oauthError:
      "Не удалось завершить подключение. Проверьте права администратора amoCRM и попробуйте ещё раз.",
    oauthSuccess: "Подключение к amoCRM выполнено.",
    openAccount: "Открыть amoCRM",
    opening: "Подключаем…",
    reconnect: "Переподключить amoCRM",
    reconnectHint: "Выберите тот же аккаунт amoCRM, чтобы восстановить доступ.",
    setup: "Настройка передачи сделок",
    statusUnknown: "Статус неизвестен",
    subdomain: "{{subdomain}}.amocrm.ru",
    unavailable:
      "Для подключения нужен публичный HTTPS-адрес кабинета. Интеграция включается в настройках сервера NEIRA.",
  },
  googleCalendar: {
    instructionReason:
      "Если вы называете здесь конкретную причину, почему времени нет, — не забудьте обновить текст при изменении расписания.",
    fromGoogle: "из Google",
    calendarTimezone: "Таймзона календаря",
    chooseManyHint:
      "Агент читает занятость и создаёт события только в выбранных календарях.",
    primaryCalendar: "{{name}} — основной",
    calendarPlaceholder: "Выберите календарь",
    calendar: "Календарь для записи",
    save: "Сохранить",
    disconnectConfirm:
      "Календарь отключится у всех агентов аккаунта. Отвязать?",
    connectedAt: "Подключён {{date}}",
    subtitle: "Агент сам записывает клиентов в ваш календарь",
    title: "Google Календарь",
    connection: "Подключение",
    account: "Google-аккаунт",
    readOnly: "Только список календарей",
    grantBooking: "Разрешить запись",
    grantBookingHint:
      "Разрешите Google Calendar проверять занятость и создавать события.",
    enabled: "Включить инструмент",
    actionHint: "Агент получает только включённые действия.",
    actionRequires: "Для этого действия нужны {{names}}.",
    chooseCalendars: "Календари для записи",
    chooseHint:
      "Агент читает занятость и создаёт события только в этом календаре.",
    chooseEmpty:
      "В Google нет календарей с правом записи. Дайте аккаунту доступ на редактирование нужного календаря.",
    chooseLimit: "Можно выбрать до 20 календарей.",
    selectionMissing:
      "Часть выбранных календарей недоступна. Обновите выбор перед включением записи.",
    accountChanged:
      "Подключён другой Google-аккаунт. Выберите календари заново.",
    businessTimezone: "Таймзона бизнеса",
    timezoneHint:
      "В этой таймзоне агент показывает время клиентам и называет её в подтверждении.",
    timezoneDefault: "Использовать часовой пояс агента",
    bookingTimeNow: "Сейчас у бизнеса:",
    calendarTimezones: "Таймзоны календарей",
    calendarsTimeHint:
      "Меняется только в настройках Google. Мы сами переводим время между таймзонами.",
    calendarTimeUnknown: "Google не передал часовой пояс",
    instruction: "Инструкция",
    instructionLabel: "Инструкция календаря",
    instructionHint:
      "Опишите услуги, мастеров, расписание и правила записи. Агент получает эту инструкцию вместе с доступом к календарю.",
    instructionComments:
      "Строки между /-/ и /-/ — примеры, агент их не читает.",
    instructionTemplate: `Настройки онлайн-записи Google Calendar.

УСЛУГИ

Индивидуальная консультация
- Онлайн-запись включена.
- Длительность услуги: 45 минут.
- Перерыв до услуги: 0 минут.
- Перерыв после услуги: 15 минут.
- Услугу оказывают специалисты Анна и Михаил.
- Услуга доступна во все рабочие дни бизнеса.
- Максимальное количество записей на услугу в день: 8.

Повторная консультация
- Онлайн-запись включена.
- Длительность услуги: 30 минут.
- Перерыв до услуги: 0 минут.
- Перерыв после услуги: 10 минут.
- Услугу оказывают специалисты Анна и Михаил.
- Услуга доступна во все рабочие дни бизнеса.
- Ограничения по количеству записей отсутствуют.

СПЕЦИАЛИСТЫ

- Анна — активный специалист.
- Михаил — активный специалист.
- Все специалисты работают по общему расписанию бизнеса.

РАСПИСАНИЕ БИЗНЕСА

- Понедельник: с 09:00 до 18:00.
- Вторник: с 09:00 до 18:00.
- Среда: с 09:00 до 18:00.
- Четверг: с 09:00 до 18:00.
- Пятница: с 09:00 до 18:00.
- Суббота: с 10:00 до 16:00.
- Воскресенье: выходной.

ВЫХОДНЫЕ, ОТПУСКА И ИСКЛЮЧЕНИЯ

- Дополнительных выходных и исключений нет.

ПРАВИЛА ЗАПИСИ

- Записывать не раньше чем через 2 часа от текущего времени.
- Записывать не дальше чем на 30 дней.
- Предлагать клиенту 3 варианта времени.
- Все даты и время интерпретировать в бизнес-таймзоне.
- Не предлагать услуги, у которых отключена онлайн-запись.
- Учитывать длительность услуги и перерывы до и после неё.
/-/
- Любое занятое событие без маркера SPECIALIST блокирует время для всех специалистов.
- Событие с маркером SPECIALIST блокирует время только для указанного специалиста.
/-/`,
    testBooking: "Записи в тестовом чате пробные.",
    accessRequired:
      "Выбранный календарь недоступен для записи. Проверьте права в Google и обновите выбор.",
    connectionRequired:
      "Подключите Google и разрешите запись, затем сохраните изменения.",
    cancel: "Отмена",
    not_configured: "Недоступно",
    disconnected: "Не подключён",
    connected: "Подключено",
    reconnect_required: "Нужно переподключить",
    unavailable: "Проверка недоступна",
    connect: "Подключить Google",
    reconnect: "Переподключить",
    reconnectHint:
      "Подтвердите доступ в Google, чтобы снова загрузить календари.",
    disconnect: "Отвязать",
    disconnecting: "Отключаем…",
    openingGoogle: "Открываем Google…",
    loading: "Проверяем подключение…",
    loadFailed: "Не удалось загрузить календари. Попробуйте ещё раз.",
    problem_network: "NEIRA не смогла связаться с Google. Повторите проверку.",
    problem_timeout: "Google не ответил вовремя. Повторите проверку.",
    problem_rate_limited:
      "Google временно ограничил запросы. Повторите чуть позже.",
    problem_configuration:
      "Проверьте настройки OAuth и доступ к Calendar API в Google Cloud.",
    problem_provider: "Google временно недоступен. Повторите проверку.",
    startFailed: "Не удалось открыть подключение Google. Попробуйте ещё раз.",
    disconnectFailed:
      "Не удалось отключить Google Calendar. Попробуйте ещё раз.",
    oauth_denied: "Вы отменили подключение в Google.",
    oauth_expired:
      "Попытка подключения завершилась. Начните подключение заново.",
    oauth_missing_permission:
      "Разрешите доступ к списку календарей в Google и повторите подключение.",
    oauth_failed: "Не удалось подключить Google Calendar. Попробуйте ещё раз.",
    oauth_provider_unavailable:
      "Google не ответил при подключении. Запустите подключение ещё раз.",
    oauth_configuration_error:
      "Google отклонил подключение. Проверьте настройки OAuth и Calendar API в Google Cloud.",
    impersonation: "Подключение доступно в вашем собственном сеансе.",
    calendars: "Доступные календари",
    empty: "В этом аккаунте Google нет доступных календарей.",
    primary: "Основной",
    role_owner: "Владелец",
    role_writer: "Редактор",
    role_writerWithoutPrivateAccess: "Редактор обычных событий",
    role_reader: "Просмотр",
    role_freeBusyReader: "Только занятость",
  },
} as const;

const en = {
  title: "Tools",
  description: "Workspace integrations and capabilities for your agents.",
  actionsCount: "Actions: {{count}}",
  viewDetails: "View details about {{name}}",
  loading: "Loading tools…",
  loadError: "Could not load tools. Please try again.",
  retry: "Retry",
  empty: "No tools are available yet.",
  close: "Close panel",
  agentTitle: "Tools",
  add: "Add",
  addTitle: "Add a tool",
  addDescription: "Choose a tool to add its actions to this agent.",
  added: "Added",
  addTool: "Add {{name}}",
  enabledCount: "Enabled: {{enabled}} of {{total}}",
  activeActions: "Actions: {{enabled}} of {{total}} enabled",
  disabledGroup: "Disabled",
  emptyAgent:
    "No tools yet. Add the first one to extend this agent’s capabilities.",
  edit: "Configure {{name}}",
  toggle: "Enable the {{name}} tool",
  toggleAction: "Enable the {{name}} action",
  actionsTitle: "Actions",
  copyActionName: "Copy {{name}} for the prompt",
  actionNameCopied: "Copied",
  actionNameCopyError: "Could not copy the action name.",
  deliveryChannels: "Delivery channels",
  delivery: {
    in_app: "In-app",
    email: "Email",
    telegram: "Telegram",
    telegramHint: "To the recipient’s connected private chat",
  },
  testNotification: "Run details show this call as a simulation.",
  remove: "Remove from agent",
  save: "Save changes",
  saving: "Saving…",
  saveError: "Could not save tools. Please try again.",
  conflict:
    "Tools were changed in another tab. Refresh the settings and try again.",
  refresh: "Refresh settings",
  unavailable:
    "This tool is not ready to connect. Check its connection on the Tools page.",
  catalog: "Open the tool catalog",
  readOnly: "Only the account owner and administrators can configure tools.",
  amocrm: {
    account: "amoCRM account",
    cancel: "Cancel",
    connect: "Connect amoCRM",
    connectHint: "Connect as an amoCRM account administrator.",
    connected: "Connected",
    disconnected: "Not connected",
    disconnect: "Disconnect",
    disconnectConfirm: "Stop updating deals for this workspace?",
    disconnectError: "Could not disconnect amoCRM. Try again.",
    disconnecting: "Disconnecting…",
    impersonation:
      "Connect amoCRM from a workspace owner or administrator’s own session.",
    loadError: "Could not check the amoCRM connection.",
    loading: "Checking the connection…",
    linkDeal: "Link a deal to an inquiry",
    linkDealHint: "Open the inquiry and enter the deal ID.",
    mapStages: "Map pipeline stages",
    mapStagesHint:
      "Open a NEIRA stage's settings and choose its amoCRM pipeline and stage.",
    needsReconnect: "Reconnect required",
    notConfigured: "Not configured",
    oauth_blocked: "Allow pop-ups for this site and select Connect again.",
    oauth_cancelled:
      "The authorization window was closed. You can try connecting again.",
    oauth_denied: "Access to amoCRM was denied. You can try connecting again.",
    oauth_failed: "Could not open amoCRM authorization. Try again.",
    oauth_starting: "Preparing the connection…",
    oauth_waiting: "Choose your account and grant access in the amoCRM window.",
    oauthError:
      "Could not complete the connection. Check your amoCRM administrator permissions and try again.",
    oauthSuccess: "amoCRM is connected.",
    openAccount: "Open amoCRM",
    opening: "Connecting…",
    reconnect: "Reconnect amoCRM",
    reconnectHint: "Select the same amoCRM account to restore access.",
    setup: "Deal synchronization setup",
    statusUnknown: "Status unknown",
    subdomain: "{{subdomain}}.amocrm.ru",
    unavailable:
      "Connecting requires a public HTTPS address for the dashboard. Enable the integration in NEIRA server settings.",
  },
  googleCalendar: {
    instructionReason:
      "If you state a specific reason why no time is available, remember to update the text when the schedule changes.",
    fromGoogle: "from Google",
    calendarTimezone: "Calendar time zone",
    chooseManyHint:
      "The agent reads availability and creates events only in the selected calendars.",
    primaryCalendar: "{{name}} — primary",
    calendarPlaceholder: "Choose a calendar",
    calendar: "Booking calendar",
    save: "Save",
    disconnectConfirm:
      "The calendar will be disconnected from all agents in this account. Disconnect?",
    connectedAt: "Connected on {{date}}",
    subtitle: "The agent books clients into your calendar",
    title: "Google Calendar",
    connection: "Connection",
    account: "Google account",
    readOnly: "Calendar list only",
    grantBooking: "Allow booking",
    grantBookingHint:
      "Authorize Google Calendar to check availability and create events.",
    enabled: "Enable tool",
    actionHint: "The agent receives the enabled actions.",
    actionRequires: "This action requires {{names}}.",
    chooseCalendars: "Calendars for booking",
    chooseHint:
      "The agent reads availability and creates events only in this calendar.",
    chooseEmpty:
      "This Google account has no writable calendars. Give it editing access in Google Calendar.",
    chooseLimit: "Select up to 20 calendars.",
    selectionMissing:
      "Some selected calendars are unavailable. Update your selection before enabling booking.",
    accountChanged:
      "A different Google account is connected. Select your calendars again.",
    businessTimezone: "Business time zone",
    timezoneHint:
      "The agent shows times to clients in this time zone and names it in the confirmation.",
    timezoneDefault: "Use the agent’s time zone",
    bookingTimeNow: "Business time now:",
    calendarTimezones: "Calendar time zones",
    calendarsTimeHint:
      "Can only be changed in Google settings. We convert times between time zones automatically.",
    calendarTimeUnknown: "Google did not provide a time zone",
    instruction: "Instruction",
    instructionLabel: "Calendar instruction",
    instructionHint:
      "Describe services, staff, schedule and booking rules. The agent receives this instruction together with calendar access.",
    instructionComments:
      "Lines between /-/ and /-/ are examples; the agent ignores them.",
    instructionTemplate: `Google Calendar booking settings.

SERVICES

Individual consultation
- Online booking is enabled.
- Service duration: 45 minutes.
- Break before the service: 0 minutes.
- Break after the service: 15 minutes.
- Anna and Michael provide this service.
- The service is available on all business days.
- Maximum bookings for this service per day: 8.

Follow-up consultation
- Online booking is enabled.
- Service duration: 30 minutes.
- Break before the service: 0 minutes.
- Break after the service: 10 minutes.
- Anna and Michael provide this service.
- The service is available on all business days.
- There is no booking limit.

SPECIALISTS

- Anna is an active specialist.
- Michael is an active specialist.
- All specialists work according to the business schedule.

BUSINESS SCHEDULE

- Monday: from 09:00 to 18:00.
- Tuesday: from 09:00 to 18:00.
- Wednesday: from 09:00 to 18:00.
- Thursday: from 09:00 to 18:00.
- Friday: from 09:00 to 18:00.
- Saturday: from 10:00 to 16:00.
- Sunday: closed.

DAYS OFF, LEAVE AND EXCEPTIONS

- There are no additional days off or exceptions.

BOOKING RULES

- Book at least 2 hours ahead of the current time.
- Accept bookings up to 30 days in advance.
- Offer the client 3 time options.
- Interpret all dates and times in the business time zone.
- Skip services for which online booking is disabled.
- Allow for the service duration and breaks before and after it.
/-/
- A busy event without a SPECIALIST marker blocks the time for all specialists.
- A busy event with a SPECIALIST marker blocks the time for the named specialist only.
/-/`,
    testBooking: "Bookings in the test chat are simulated.",
    accessRequired:
      "A selected calendar is unavailable for booking. Check access in Google and update your selection.",
    connectionRequired:
      "Connect Google and approve booking access, then save your changes.",
    cancel: "Cancel",
    not_configured: "Unavailable",
    disconnected: "Disconnected",
    connected: "Connected",
    reconnect_required: "Reconnect required",
    unavailable: "Check unavailable",
    connect: "Connect Google",
    reconnect: "Reconnect",
    reconnectHint: "Authorize access in Google to load your calendars again.",
    disconnect: "Disconnect",
    disconnecting: "Disconnecting…",
    openingGoogle: "Opening Google…",
    loading: "Checking the connection…",
    loadFailed: "Could not load your calendars. Try again.",
    problem_network: "NEIRA could not reach Google. Retry the check.",
    problem_timeout: "Google took too long to respond. Retry the check.",
    problem_rate_limited:
      "Google is temporarily limiting requests. Try again shortly.",
    problem_configuration:
      "Check OAuth settings and Calendar API access in Google Cloud.",
    problem_provider: "Google is temporarily unavailable. Retry the check.",
    startFailed: "Could not open the Google authorization page. Try again.",
    disconnectFailed: "Could not disconnect Google Calendar. Try again.",
    oauth_denied: "You canceled the connection in Google.",
    oauth_expired:
      "This connection attempt ended. Start again to connect Google.",
    oauth_missing_permission:
      "Allow access to your calendar list in Google and reconnect.",
    oauth_failed: "Could not connect Google Calendar. Try again.",
    oauth_provider_unavailable:
      "Google did not respond during setup. Start the connection again.",
    oauth_configuration_error:
      "Google declined the connection. Check OAuth and Calendar API in Google Cloud.",
    impersonation: "Switch back to your own session to connect Google.",
    calendars: "Available calendars",
    empty: "This Google account has no available calendars.",
    primary: "Primary",
    role_owner: "Owner",
    role_writer: "Editor",
    role_writerWithoutPrivateAccess: "Public event editor",
    role_reader: "Viewer",
    role_freeBusyReader: "Free/busy only",
  },
} satisfies Record<keyof typeof ru, string | Record<string, string>>;

export const toolsTranslations = { ru, en } as const;
