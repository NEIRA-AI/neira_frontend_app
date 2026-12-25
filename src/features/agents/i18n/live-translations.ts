const ru = {
  classificationTitle: "Определение статуса",
  classificationWaiting:
    "Ожидает определения статуса. Ответ клиенту обрабатывается отдельно.",
  classificationFailed: "Не удалось определить статус обращения.",
  classificationChanged: "Обращение переведено в статус «{{name}}».",
  classificationUnchanged: "Текущий статус сохранён.",
  classificationUncertain: "Недостаточно уверенности для смены статуса.",
  classificationSkipped:
    "Определение пропущено: обращение, воронка или подключение изменились.",
  classificationProbabilities: "Вероятности статусов",
  classificationKeepCurrent: "Оставить текущий статус",
  classificationRetry: "Повторить определение статуса",
  classificationRetryError:
    "Не удалось запустить повтор. Обновите данные и попробуйте ещё раз.",
  collecting: "Собирает сообщения",
  waitingForWorkingHours: "Ожидает рабочего времени",
  nextWorkingTime: "Начало рабочего времени: {{date}}",
  sourceMessageCount: "Сообщений: {{count}} · один ответ",
  sourceMessages: "Сообщения клиента · {{count}}",
  collectingUntil: "Ждём продолжения до {{date}}",
  agentAuthorHint: "Ответ отправлен AI-агентом по опубликованным настройкам.",
  openAgent: "Открыть агента",
  connectionTab: "Подключение",
  statisticsTab: "Статистика и лог",
  statisticsRestricted:
    "Статистика и лог доступны владельцу и администраторам аккаунта.",
  replyFilter: "Фильтр ответов",
  retryWithPublishedHint:
    "При повторе агент заново подготовит ответ по текущей публикации. Если нужно исправить настройки, сначала опубликуйте изменения.",
  allReplies: "Все",
  needsAttention: "Требуют внимания: {{count}}",
  noAttention: "Нет ответов, требующих внимания",
  noAttentionHint: "Откройте «Все», чтобы посмотреть остальные ответы.",
  publish: "Опубликовать",
  republish: "Обновить публикацию",
  publishing: "Публикуем…",
  publishTitle: "Опубликовать настройки агента?",
  publishDescription:
    "В каналах агент будет использовать сохранённую версию промпта {{version}}, выбранную модель, значения переменных и инструменты.",
  publishEffect:
    "Настройки применятся к новым сообщениям. Уже начатые ответы завершатся с прежними настройками.",
  publishInactive:
    "Агент выключен. Чтобы он начал отвечать, включите его и добавьте каналы во вкладке «Подключение».",
  saveBeforePublish: "Сначала сохраните изменения промпта.",
  published: "Опубликовано {{date}} · Версия промпта {{version}}",
  notPublished: "Агент ещё не опубликован",
  notPublishedHint:
    "Сохраните промпт и опубликуйте настройки. Затем агент сможет отвечать в подключённых каналах.",
  publicationTitle: "Работа в каналах",
  publicationModel: "Модель: {{model}}",
  publishModelChanged:
    "Текущая модель изменилась на «{{model}}». Откройте подтверждение заново.",
  publicationModelOriginal: "Исходная модель публикации {{model}}",
  prompt: "Перейти к промпту",
  activeHint:
    "Агент отвечает на новые сообщения по опубликованным настройкам в каналах, где доступна обработка сообщений.",
  inactiveHint:
    "Агент выключен. Новые ответы не запускаются; сохранённые задания продолжатся после включения.",
  servicePaused: "Ответы временно приостановлены",
  servicePausedHint:
    "Сообщения сохраняются. Обработка продолжится после восстановления сервиса.",
  channelsTitle: "Подключённые каналы",
  channelsHint:
    "Один агент может отвечать в нескольких каналах. Для каждого канала используется его подключение к Telegram или VK.",
  addChannel: "Добавить канал",
  chooseChannels: "Выберите каналы",
  chooseChannelsHint:
    "Выберите подключённые каналы рабочего пространства для этого агента.",
  connected: "Подключён",
  connect: "Подключить",
  connecting: "Подключаем…",
  premiumBindingHint:
    "Агент может ответить в течение 24 часов после последнего сообщения клиента.",
  assigned: "Связан с агентом «{{name}}»",
  reconnectChannel: "Переподключите канал в его настройках",
  activeChannel: "Канал подключён",
  channelUnavailable: "Канал недоступен",
  noChannels: "Каналы ещё не добавлены",
  noChannelsHint:
    "Добавьте каналы, чтобы агент отвечал клиентам там, где они вам пишут.",
  noAvailableChannels: "В аккаунте пока нет подключённых каналов.",
  createChannel: "Подключить новый канал",
  openChannel: "Открыть канал «{{name}}»",
  channelActions: "Действия с каналом «{{name}}»",
  exclusionLists: "Списки исключений",
  disconnectFromAgent: "Отключить от агента",
  disconnect: "Отключить агента",
  disconnectTitle: "Отключить агента от канала?",
  disconnectHint:
    "В канале «{{name}}» агент перестанет отвечать. Неотправленные ответы будут отменены; уже начатая отправка может завершиться.",
  premiumDisconnectHint: "Привязка к каналу «{{name}}» будет удалена.",
  repliesTitle: "Ответы в каналах",
  repliesHint:
    "Здесь видны обработка сообщений, доставка ответов и ошибки, которые требуют внимания.",
  noReplies: "Ответов пока нет",
  noRepliesHint:
    "Включите агента, подключите канал и напишите в него с клиентского аккаунта.",
  client: "Клиент",
  attachment: "Сообщение с вложением",
  details: "Детали ответа",
  detailsHint: "Проверьте обработку сообщения и отправку ответа клиенту.",
  openConversation: "Открыть диалог",
  attempts: "Попыток: {{count}}",
  publicationNumber: "Публикация {{number}}",
  nextAttempt: "Следующая попытка: {{date}}",
  answer: "Ответ агента",
  processingDetails: "Как агент подготовил ответ",
  attempt: "Попытка {{number}}",
  retry: "Повторить",
  retryReply: "Повторить обработку",
  retryUncertain: "Отправить повторно",
  retryUncertainTitle: "Повторить отправку?",
  retryUncertainHint:
    "Канал не подтвердил доставку. Ответ уже мог прийти клиенту. Проверьте диалог перед повтором — иначе клиент может получить дубликат.",
  waitingForResolution:
    "Следующие ответы в этом диалоге ожидают решения: повторите обработку или отмените этот ответ.",
  cancelReply: "Отменить ответ",
  cancelTitle: "Отменить этот ответ?",
  cancelHint:
    "Этот ответ больше не будет отправляться. Следующие сообщения диалога смогут продолжить обработку.",
  cancelledHint: "Обработка отменена. История и результаты попыток сохранены.",
  close: "Закрыть",
  back: "Назад",
  loading: "Загружаем…",
  loadError: "Не удалось загрузить данные. Попробуйте ещё раз.",
  actionError:
    "Не удалось выполнить действие. Обновите данные и повторите попытку.",
  refresh: "Обновить данные",
  more: "Показать ещё",
  readOnly:
    "Подключать каналы и публиковать агента могут владелец и администратор аккаунта.",
  status: {
    pending: "Ожидает обработки",
    generating: "Готовит ответ",
    ready: "Ответ готов",
    sending: "Отправляется",
    retry: "Ожидает повтора",
    failed: "Нужна помощь",
    uncertain: "Доставка не подтверждена",
    completed: "Отправлен",
    cancelled: "Отменён",
  },
  errors: {
    generic: "Не удалось выполнить действие. Попробуйте ещё раз.",
    revision_conflict:
      "Настройки уже изменились. Обновите данные и проверьте их перед публикацией.",
    missing_prompt_variables:
      "В промпте есть переменные без значений. Добавьте их перед публикацией.",
    context_too_large:
      "Запрос превышает лимит контекста. Опубликуйте модель с большим окном или сократите промпт и повторите обработку.",
    model_unavailable:
      "Модель недоступна. Опубликуйте другую модель и повторите обработку.",
    provider_model_unavailable:
      "Модель недоступна. Опубликуйте другую модель и повторите обработку.",
    model_tools_unsupported:
      "Модель не поддерживает инструменты этого агента. Опубликуйте другую модель и повторите обработку.",
    tool_context_too_large:
      "Результаты инструментов превышают лимит контекста модели. Опубликуйте модель с большим окном и повторите обработку.",
    model_service:
      "Сервис моделей временно недоступен. Обратитесь в поддержку.",
    provider_timeout: "Модель не успела ответить. Обработку можно повторить.",
    provider_unavailable:
      "Сервис временно недоступен. Обработка будет повторена, если остались автоматические попытки.",
    provider_rate_limited:
      "Сервис моделей временно ограничил запросы. Обработку можно повторить.",
    connection_unavailable:
      "Канал отключён. Переподключите его, чтобы продолжить отправку.",
    channel_not_connected: "Этот канал нужно сначала переподключить.",
    channel_already_assigned:
      "Канал уже связан с другим агентом. Сначала отключите его от прежнего агента.",
    channel_unbound: "Агент отключён от этого канала.",
    conversation_agent_paused:
      "Ответ отменён. Агент остановлен в этом диалоге.",
    operator_replied: "Клиенту уже ответил оператор. Ответ агента отменён.",
    instagram_reply_window_expired:
      "24-часовое окно ответа в Instagram истекло.",
    instagram_connection_changed:
      "Подключение Instagram изменилось. Агент ответит на новое входящее сообщение.",
    instagram_rate_limited: "Instagram временно ограничил отправку сообщений.",
    delivery_unknown:
      "Канал не подтвердил доставку. Проверьте диалог перед повторной отправкой.",
    agent_disabled: "Агент выключен. Включите его, чтобы продолжить обработку.",
    worker_interrupted:
      "Обработка была прервана перезапуском сервиса. Результат этой попытки сохранён в истории.",
    invalid_token: "Доступ к каналу потерян. Переподключите канал.",
    missing_permissions:
      "У канала недостаточно прав для отправки. Проверьте настройки подключения.",
    cancelled_by_manager: "Ответ отменён пользователем.",
  },
} as const;

const en = {
  classificationTitle: "Status determination",
  classificationWaiting:
    "Waiting to determine the status. The customer reply is processed separately.",
  classificationFailed: "Could not determine the inquiry status.",
  classificationChanged: "Inquiry moved to “{{name}}”.",
  classificationUnchanged: "The current status was kept.",
  classificationUncertain: "Not enough certainty to change the status.",
  classificationSkipped:
    "Skipped because the inquiry, funnel, or connection changed.",
  classificationProbabilities: "Status probabilities",
  classificationKeepCurrent: "Keep the current status",
  classificationRetry: "Retry status determination",
  classificationRetryError: "Could not start a retry. Refresh and try again.",
  collecting: "Collecting messages",
  waitingForWorkingHours: "Waiting for working hours",
  nextWorkingTime: "Working hours begin: {{date}}",
  sourceMessageCount: "Messages: {{count}} · one reply",
  sourceMessages: "Customer messages · {{count}}",
  collectingUntil: "Waiting for more messages until {{date}}",
  agentAuthorHint:
    "This reply was sent by an AI agent using its published settings.",
  openAgent: "Open agent",
  connectionTab: "Connections",
  statisticsTab: "Statistics and logs",
  statisticsRestricted:
    "Statistics and logs are available to account owners and administrators.",
  replyFilter: "Filter replies",
  retryWithPublishedHint:
    "Retrying prepares a new reply using the current publication. Publish any settings changes first.",
  allReplies: "All",
  needsAttention: "Needs attention: {{count}}",
  noAttention: "No replies need attention",
  noAttentionHint: "Open All to see the other replies.",
  publish: "Publish",
  republish: "Update publication",
  publishing: "Publishing…",
  publishTitle: "Publish agent settings?",
  publishDescription:
    "In connected channels, the agent will use saved prompt version {{version}}, the selected model, variable values, and tools.",
  publishEffect:
    "These settings apply to new messages. Replies already in progress will finish with their previous settings.",
  publishInactive:
    "The agent is off. To start replies, turn it on and add channels on the Connections tab.",
  saveBeforePublish: "Save your prompt changes first.",
  published: "Published {{date}} · Prompt version {{version}}",
  notPublished: "The agent has not been published yet",
  notPublishedHint:
    "Save your prompt and publish the settings so the agent can reply in connected channels.",
  publicationTitle: "Replies in channels",
  publicationModel: "Model: {{model}}",
  publishModelChanged:
    "The current model changed to {{model}}. Reopen the confirmation to review it.",
  publicationModelOriginal: "Originally published with {{model}}",
  prompt: "Go to prompt",
  activeHint:
    "The agent uses its published settings to reply to new messages in channels that support replies.",
  inactiveHint:
    "The agent is off. New replies will not start; saved work resumes when it is turned on.",
  servicePaused: "Replies are temporarily paused",
  servicePausedHint:
    "Messages are saved. Processing will continue when the service recovers.",
  channelsTitle: "Connected channels",
  channelsHint:
    "One agent can reply in several channels, using each channel’s Telegram or VK connection.",
  addChannel: "Add a channel",
  chooseChannels: "Choose channels",
  chooseChannelsHint: "Choose connected workspace channels for this agent.",
  connected: "Connected",
  connect: "Connect",
  connecting: "Connecting…",
  premiumBindingHint:
    "The agent can reply within 24 hours of the customer's last message.",
  assigned: "Assigned to {{name}}",
  reconnectChannel: "Reconnect this channel in its settings",
  activeChannel: "Channel connected",
  channelUnavailable: "Channel unavailable",
  noChannels: "No channels added yet",
  noChannelsHint:
    "Add channels so the agent can reply where your customers message you.",
  noAvailableChannels: "This account has no connected channels yet.",
  createChannel: "Connect a new channel",
  openChannel: "Open {{name}}",
  channelActions: "Actions for channel {{name}}",
  exclusionLists: "Exclusion lists",
  disconnectFromAgent: "Disconnect from agent",
  disconnect: "Disconnect agent",
  disconnectTitle: "Disconnect the agent from this channel?",
  disconnectHint:
    "The agent will stop replying in {{name}}. Unsent replies will be cancelled; a send already in progress may still finish.",
  premiumDisconnectHint: "The assignment to {{name}} will be removed.",
  repliesTitle: "Channel replies",
  repliesHint:
    "Check message processing, reply delivery, and errors that need attention.",
  noReplies: "No replies yet",
  noRepliesHint:
    "Turn on the agent, connect a channel, then message it from a customer account.",
  client: "Customer",
  attachment: "Message with an attachment",
  details: "Reply details",
  detailsHint: "Check how the message was processed and the reply delivered.",
  openConversation: "Open conversation",
  attempts: "Attempts: {{count}}",
  publicationNumber: "Publication {{number}}",
  nextAttempt: "Next attempt: {{date}}",
  answer: "Agent reply",
  processingDetails: "How the agent prepared this reply",
  attempt: "Attempt {{number}}",
  retry: "Retry",
  retryReply: "Retry processing",
  retryUncertain: "Send again",
  retryUncertainTitle: "Send this reply again?",
  retryUncertainHint:
    "The channel did not confirm delivery. The customer may already have received this reply. Check the conversation first to avoid a duplicate.",
  waitingForResolution:
    "Later replies in this conversation are waiting. Retry processing or cancel this reply to continue.",
  cancelReply: "Cancel reply",
  cancelTitle: "Cancel this reply?",
  cancelHint:
    "This reply will no longer be sent. Later messages in the conversation can continue processing.",
  cancelledHint:
    "Processing was cancelled. The history and attempt results are preserved.",
  close: "Close",
  back: "Back",
  loading: "Loading…",
  loadError: "Could not load the data. Please try again.",
  actionError: "Could not complete the action. Refresh the data and try again.",
  refresh: "Refresh data",
  more: "Show more",
  readOnly:
    "Only account owners and administrators can connect channels and publish the agent.",
  status: {
    pending: "Waiting",
    generating: "Preparing a reply",
    ready: "Reply ready",
    sending: "Sending",
    retry: "Waiting to retry",
    failed: "Needs attention",
    uncertain: "Delivery unconfirmed",
    completed: "Sent",
    cancelled: "Cancelled",
  },
  errors: {
    generic: "Could not complete the action. Please try again.",
    revision_conflict:
      "The settings have changed. Refresh and review them before publishing.",
    missing_prompt_variables:
      "Some prompt variables have no values. Add them before publishing.",
    context_too_large:
      "The request exceeds the context limit. Publish a model with a larger window or shorten the prompt, then retry processing.",
    model_unavailable:
      "The model is unavailable. Publish a different model and retry processing.",
    provider_model_unavailable:
      "The model is unavailable. Publish a different model and retry processing.",
    model_tools_unsupported:
      "The model does not support this agent’s tools. Publish a different model and retry processing.",
    tool_context_too_large:
      "Tool results exceed the context limit. Publish a model with a larger window and retry processing.",
    model_service:
      "The model service is temporarily unavailable. Contact support.",
    provider_timeout:
      "The model took too long to reply. You can retry processing.",
    provider_unavailable:
      "The service is temporarily unavailable. Processing will retry if automatic attempts remain.",
    provider_rate_limited:
      "The model service temporarily limited requests. You can retry processing.",
    connection_unavailable:
      "The channel is disconnected. Reconnect it to continue sending.",
    channel_not_connected: "Reconnect this channel first.",
    channel_already_assigned:
      "This channel is assigned to another agent. Disconnect it from that agent first.",
    channel_unbound: "The agent has been disconnected from this channel.",
    conversation_agent_paused:
      "Reply cancelled. The agent is paused in this conversation.",
    operator_replied:
      "An operator has already replied. The agent reply was cancelled.",
    instagram_reply_window_expired:
      "The 24-hour Instagram reply window has closed.",
    instagram_connection_changed:
      "The Instagram connection changed. The agent can reply to new incoming messages.",
    instagram_rate_limited: "Instagram temporarily limited message sending.",
    delivery_unknown:
      "The channel did not confirm delivery. Check the conversation before sending again.",
    agent_disabled: "The agent is off. Turn it on to continue processing.",
    worker_interrupted:
      "Processing was interrupted by a service restart. This attempt is preserved in the history.",
    invalid_token: "Channel access was lost. Reconnect the channel.",
    missing_permissions:
      "The channel has insufficient permissions to send. Check its connection settings.",
    cancelled_by_manager: "The reply was cancelled by a user.",
  },
} satisfies {
  [K in keyof typeof ru]: (typeof ru)[K] extends string
    ? string
    : Record<keyof (typeof ru)[K], string>;
};

export const agentsLiveTranslations = { ru, en } as const;
