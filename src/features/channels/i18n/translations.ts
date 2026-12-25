const ru = {
  title: "Каналы связи",
  connect: "Подключить канал",
  emptyTitle: "Подключите первый канал связи",
  emptyDescription:
    "Выберите сервис, из которого хотите получать события в NEIRA.",
  emptyReadOnlyTitle: "Каналов пока нет",
  emptyReadOnlyDescription:
    "Владелец или администратор пространства может подключить первый канал.",
  supportedNow:
    "Telegram Bot, Telegram Premium, VK, HeadHunter, Whatsapp (Wazzup) и Instagram Official",
  loading: "Загружаем каналы…",
  loadError: "Не удалось загрузить каналы.",
  retry: "Повторить",
  search: "Поиск по каналам",
  noResults: "Каналы не найдены",
  noResultsDescription: "Попробуйте изменить поисковый запрос.",
  channel: "Канал",
  status: "Статус",
  funnel: "Воронка",
  identifier: "Идентификатор",
  lastCheck: "Последняя проверка",
  neverChecked: "Ещё не проверялось",
  notSelected: "Не выбрана",
  actions: "Действия с каналом",
  settings: "Настройки",
  check: "Проверить подключение",
  refresh: "Обновить информацию",
  reconnect: "Переподключить",
  reconnectTitle: "Переподключить канал",
  reconnectDescription:
    "Вставьте действующий токен этого же канала. Его ID и история в NEIRA сохранятся.",
  reconnectSubmit: "Переподключить",
  reconnecting: "Переподключаем…",
  disconnect: "Отключить",
  delete: "Удалить",
  active: "Активен",
  disconnected: "Отключён",
  needsReconnect: "Требуется переподключение",
  checking: "Проверяется",
  error: "Ошибка подключения",
  warning: "Требует внимания",
  pending: "Подключается",
  archived: "Удалён",
  unavailable: "Недоступен",
  telegramBot: "Telegram Bot",
  telegramPremium: "Telegram Premium",
  instagramOfficial: "Instagram Official",
  instagramAccountType: "Тип аккаунта",
  instagramOAuthPrompt:
    "Нажмите «Проверить подключение», чтобы продолжить в Instagram.",
  instagramOAuthWaiting: "Завершите авторизацию во вкладке Instagram.",
  instagramOAuthTabUnavailable:
    "Не удалось открыть вкладку Instagram. Попробуйте снова.",
  instagramOAuthError: "Не удалось завершить подключение Instagram.",
  instagramOAuthExpired: "Время подключения истекло. Откройте Instagram снова.",
  instagramOAuthDenied: "Подключение отменено в Instagram.",
  instagramDataTitle: "Информация о запрашиваемых данных",
  instagramPermissionsTitle: "Запрашиваемые разрешения",
  instagramPermissionBasic:
    "Доступ к основной информации профиля, включая ID, имя пользователя и тип аккаунта.",
  instagramPermissionMessages:
    "Чтение и отправка сообщений через Instagram Direct.",
  instagramPermissionComments:
    "Доступ к комментариям, включая комментарии в прямых эфирах и упоминания в комментариях.",
  instagramDataPurposeTitle: "Как NEIRA использует эти данные",
  instagramDataPurposeProfile: "Показывать доступные сведения о профиле.",
  instagramDataPurposeMessaging:
    "Поддерживать обмен сообщениями и работу чат-бота.",
  instagramDataPurposeIdentification:
    "Идентифицировать собеседников для персонализации ответов.",
  instagramDataPrivacy: "Политика конфиденциальности NEIRA",
  instagramUnsubscribePending:
    "Канал отключён. NEIRA повторит снятие подписки Instagram.",
  instagramMessage: "Входящее Direct",
  instagramMessageEcho: "Исходящее Direct",
  instagramMessageDeleted: "Удаление сообщения Direct",
  instagramPostback: "Нажатие кнопки в Direct",
  instagramComment: "Комментарий в Instagram",
  instagramLiveComment: "Комментарий в прямом эфире Instagram",
  premiumAccount: "Аккаунт Telegram",
  premiumGetLink: "Получить ссылку",
  premiumNewLink: "Обновить ссылку",
  premiumLink: "Ссылка для подключения",
  premiumLinkLoading: "Получаем ссылку…",
  premiumLinkExpiresAt: "Ссылка действует до {{date}}",
  premiumCopyLink: "Скопировать ссылку",
  premiumLinkCopied: "Ссылка скопирована.",
  premiumLinkCopyFailed: "Не удалось скопировать ссылку.",
  premiumOpenTelegram: "Открыть Telegram",
  premiumWaitingTelegram:
    "Следуйте инструкции бота в Telegram. Кабинет сам обновит статус подключения.",
  premiumMissingPermissions: "Включите недостающие разрешения в Telegram.",
  premiumCanReply: "Ответы на сообщения",
  premiumCanReadMessages: "Отмечать сообщения прочитанными",
  premiumReady: "Проверяем подключение к Telegram…",
  premiumExpired: "Срок действия ссылки истёк. Получите новую.",
  premiumCompleted: "Канал подключён.",
  premiumStatusFailed: "Не удалось получить статус заявки.",
  premiumRequestFailed: "Не удалось продолжить подключение. Повторите попытку.",
  premiumRetryVerification: "Повторить проверку",
  premiumReconnectAccount:
    "Откройте ссылку с тем же аккаунтом Telegram для канала «{{name}}».",
  reconnectSuccess: "Канал переподключён",
  accountAlreadyConnected:
    "Этот аккаунт уже подключён в другом пространстве. Сначала отключите его там.",
  premiumChannelExists:
    "Канал уже есть в этом пространстве. Переподключите его из списка каналов.",
  premiumDisconnectDescription:
    "Канал останется в списке. Доступ бота в Telegram можно отозвать в настройках Telegram.",
  vkCommunity: "Сообщество VK",
  headHunter: "HeadHunter",
  hhEmployer: "Работодатель на HeadHunter",
  hhUserId: "ID пользователя HH",
  hhEmployerId: "ID работодателя",
  hhMessaging:
    "Переписка с соискателями появится в разделе «Сообщения». Отвечайте сами или подключите агента. Через NEIRA в HeadHunter можно отправить только текст.",
  hhNamePlaceholder: "Например, Подбор персонала",
  hhToken: "OAuth-токен менеджера HH",
  hhTokenPlaceholder: "Вставьте access_token без Bearer",
  hhReconnectDescription:
    "Войдите под прежним аккаунтом менеджера и выберите того же работодателя. ID канала, воронка и история сохранятся.",
  hhOAuthChecking: "Проверяем доступность входа через hh.ru…",
  hhOAuthDescription:
    "Войдите на hh.ru как менеджер работодателя и разрешите NEIRA доступ к чатам. После возврата проверьте компанию и подтвердите подключение.",
  hhOAuthSignIn: "Войти через hh.ru",
  hhOAuthReview: "Подтвердите подключение HeadHunter",
  hhOAuthReconnect:
    "Проверьте компанию и аккаунт менеджера. Название канала и воронка останутся прежними.",
  hhOAuthManual: "Ввести токен вручную",
  hhOAuthHideManual: "Скрыть ввод токена",
  hhOAuthUnavailable:
    "Вход через hh.ru не настроен. Можно подключить канал по токену менеджера.",
  hhOAuthStatusError:
    "Не удалось проверить доступность входа через hh.ru. Можно ввести токен вручную.",
  hhOAuthStorage:
    "Браузер не разрешает сохранить данные входа в этой вкладке. Разрешите хранение данных сайта или введите токен вручную.",
  hhOAuthFailed:
    "Не удалось завершить вход через hh.ru. Начните подключение заново.",
  hhOAuthExpired:
    "Ссылка уже использована, устарела или открыта в другой вкладке. Начните подключение заново.",
  hhOAuthDenied:
    "Вы не разрешили NEIRA доступ к HeadHunter. Канал остался без изменений.",
  hhOAuthContextChanged:
    "Аккаунт или рабочее пространство изменились. Вернитесь в исходное пространство и начните подключение заново.",
  hhOAuthIdentityChanged:
    "Вы вошли под другим аккаунтом или выбрали другую компанию. Переподключите канал с исходным аккаунтом менеджера.",
  hhOAuthRestart: "Начать заново",
  hhOAuthReturn: "Вернуться к каналу",
  hhFunnelOptional:
    "Выберите воронку, чтобы вести обращения соискателей по этапам и настроить досылки. Можно продолжить без воронки.",
  hhKeepFunnel: "Оставить как есть",
  hhKeepFunnelHint:
    "По умолчанию новый канал подключится без воронки, а у существующего сохранится прежняя привязка.",
  hhMissingPermissions:
    "Проверьте, что менеджеру и приложению в HeadHunter доступны чаты и события работодателя.",
  hhWebhookConflict:
    "Не удалось подключить события HH. Проверьте, есть ли у этого пользователя другая подписка в том же приложении.",
  hhRequestTimeout:
    "Ответ от HeadHunter задерживается. Перед повторной попыткой проверьте статус канала в списке.",
  connectionInProgress:
    "Подключение уже выполняется. Дождитесь завершения и проверьте статус канала в списке.",
  whatsappWazzup: "Whatsapp (Wazzup)",
  wazzupChooseAccount: "Выберите аккаунт Wazzup",
  wazzupAccountActions: "Действия с аккаунтом {{name}}",
  wazzupCheckInactive:
    "Аккаунт Wazzup неактивен. Проверьте API-ключ и права доступа.",
  wazzupCheckFailed: "Не удалось проверить подключение Wazzup.",
  wazzupChannelAvailable: "Канал активен в Wazzup.",
  wazzupChannelMissing: "Канал недоступен в аккаунте Wazzup.",
  wazzupChannelInactive: "Канал неактивен в Wazzup.",
  wazzupChannelDisconnectDescription:
    "NEIRA перестанет принимать события этого канала. Канал останется в списке, и его можно будет переподключить.",
  wazzupChannelDeleteDescription:
    "Канал исчезнет из списка, и NEIRA перестанет принимать его события. История переписок сохранится.",
  wazzupAddAccount: "Подключить новый аккаунт",
  wazzupAccount: "Аккаунт Wazzup",
  wazzupSetupTitle: "Подключение аккаунта Wazzup",
  wazzupApiKey: "API-ключ",
  wazzupApiKeyHint:
    "API-ключ даёт доступ к аккаунту Wazzup. Не передавайте и не публикуйте его.",
  wazzupApiKeyPreview: "Превью API-ключа",
  wazzupApiKeySaved: "API-ключ сохранён",
  wazzupApiKeyPlaceholder: "Вставьте API-ключ Wazzup",
  wazzupNewKeyPlaceholder: "Новый API-ключ Wazzup",
  wazzupShowKey: "Показать API-ключ",
  wazzupHideKey: "Скрыть API-ключ",
  wazzupReplaceKey: "Изменить API-ключ",
  wazzupKeyReplaced: "API-ключ обновлён.",
  wazzupManage: "Управлять аккаунтом Wazzup",
  wazzupAccountLoadError: "Не удалось загрузить аккаунты Wazzup.",
  wazzupMissingAccount: "Аккаунт Wazzup не найден.",
  wazzupChannels: "Каналы",
  wazzupRefreshChannels: "Обновить список каналов",
  wazzupChannelsLoadError: "Не удалось загрузить список каналов Wazzup.",
  wazzupNoChannels: "В этом аккаунте Wazzup нет каналов WhatsApp.",
  wazzupChooseChannel: "Подключить канал {{name}}",
  wazzupUnknownNumber: "Номер недоступен",
  wazzupUnpaid: "Не оплачен",
  wazzupInactive: "Неактивен",
  wazzupChannelUnavailable: "Недоступен в Wazzup",
  wazzupMissingSelection:
    "Недоступные в Wazzup каналы будут отключены при сохранении.",
  wazzupSelectionSaved: "Выбор каналов сохранён.",
  wazzupSaveFailed: "Не удалось сохранить выбор каналов.",
  wazzupCreateFailed: "Не удалось подключить аккаунт Wazzup.",
  wazzupReplaceFailed: "Не удалось изменить API-ключ.",
  wazzupInvalidKey:
    "Неверный API-ключ Wazzup. Проверьте ключ и попробуйте снова.",
  wazzupKeyPermissions: "Wazzup отклонил запрос. Проверьте доступ API-ключа.",
  wazzupKeyMissingChannels:
    "Новый ключ должен давать доступ ко всем выбранным каналам.",
  wazzupIdentityUnverified:
    "Не удалось подтвердить, что ключ относится к этому аккаунту. Создайте новое подключение.",
  wazzupStaleSelection:
    "Список каналов изменился. Обновите его и повторите действие.",
  wazzupChannelAlreadySelected:
    "Канал уже выбран в другом аккаунте Wazzup этого пространства.",
  wazzupWebhookReconnect: "Переподключить вебхук",
  wazzupWebhookUpdated: "Вебхук Wazzup обновлён.",
  wazzupWebhookUpdateFailed: "Не удалось переподключить вебхук Wazzup.",
  wazzupWebhookTestFailed:
    "Wazzup не смог проверить вебхук. Проверьте доступность публичного адреса NEIRA и повторите попытку.",
  wazzupDelete: "Удалить подключение",
  wazzupDeleteTitle: "Удалить подключение Wazzup?",
  wazzupDeleteDescription:
    "Аккаунт «{{name}}» будет удалён, а его каналы исчезнут из списка. История диалогов сохранится.",
  wazzupDeleteFailed: "Не удалось удалить подключение Wazzup.",
  wazzupDeleteSuccess: "Подключение Wazzup удалено",
  guideTitleWazzup: "Подключение канала Whatsapp (Wazzup)",
  guideWazzup1:
    "Войдите в личный кабинет Wazzup и откройте раздел «Интеграции».",
  guideWazzup2: "Выберите «API» и скопируйте API-ключ.",
  guideWazzup3:
    "Заполните «Название в NEIRA», вставьте API-ключ и нажмите «Проверить подключение».",
  guideWazzup4: "Выберите один канал WhatsApp и нажмите «Подключить канал».",
  guideImportant: "Важно",
  guideWazzupWarning:
    "API-ключ даёт доступ ко всем каналам аккаунта Wazzup. Не передавайте его третьим лицам.",
  connectTitle: "Подключение канала",
  choose: "Выбор канала",
  setup: "Настройка",
  connectFunnel: "Подключение воронки",
  back: "Назад",
  continue: "Продолжить",
  cancel: "Отмена",
  create: "Подключить канал",
  connecting: "Подключаем канал…",
  checkingConnection: "Проверяем подключение…",
  refreshing: "Обновляем информацию…",
  chooseTitle: "Выберите канал",
  setupTitle: "Настройка канала",
  howConnect: "Как подключить?",
  channelName: "Название в NEIRA",
  namePlaceholder: "Например, Основной бот",
  telegramToken: "Токен Telegram-бота",
  vkToken: "Ключ доступа сообщества VK",
  telegramTokenPlaceholder: "Вставьте токен из @BotFather",
  vkTokenPlaceholder: "Вставьте ключ доступа сообщества",
  vkGroupId: "ID сообщества VK",
  vkGroupIdPlaceholder: "Например, 123456789",
  invalidGroupId: "Укажите числовой ID сообщества VK.",
  invalidVkCommunity:
    "Сообщество VK не найдено или ключ относится к другому сообществу. Проверьте ID и ключ.",
  secretHint: "Токен даёт доступ к каналу. Не передавайте и не публикуйте его.",
  validate: "Проверить подключение",
  validating: "Проверяем…",
  requiredName: "Укажите название канала.",
  requiredToken: "Введите токен доступа.",
  validationFailed: "Не удалось проверить подключение. Попробуйте ещё раз.",
  invalidToken: "Токен недействителен. Проверьте его и попробуйте снова.",
  missingPermissions: "Не хватает прав. Проверьте разрешения токена.",
  providerRejected: "Сервис отклонил запрос. Проверьте настройки канала.",
  vkMissingPermissions:
    "У ключа недостаточно прав. Проверьте разрешения сообщества VK и создайте новый ключ.",
  providerUnavailable:
    "Сейчас не удалось связаться с сервисом канала. Повторите позже.",
  webhookSetupFailed:
    "Не удалось настроить получение событий у провайдера. Повторите позже.",
  invalidFunnel: "Выбранная воронка недоступна. Выберите другую.",
  webhookReplaced:
    "Адрес получения событий у провайдера изменился. Переподключите канал.",
  connectionSuperseded:
    "Более новое подключение заменило эту попытку. Проверьте канал и повторите при необходимости.",
  webhookRemovalFailed:
    "Канал отключён в NEIRA, но webhook у провайдера не удалился. Проверьте его настройки у провайдера.",
  funnelDeleted:
    "Привязанная воронка удалена, поэтому канал остановлен. Переподключите его, чтобы возобновить работу.",
  channelIdentityChanged:
    "Токен относится к другому каналу. Проверьте токен и переподключите исходный канал.",
  validated: "Доступ подтверждён. Можно выбрать воронку.",
  funnelTitle: "Подключение воронки",
  funnelOptional:
    "Этот шаг необязателен. Выберите воронку, если хотите позже собирать в ней обращения. Для личного бота можно продолжить без воронки.",
  premiumFunnelOptional:
    "Выбор воронки необязателен. Она будет использоваться, когда NEIRA начнёт принимать сообщения Telegram Premium.",
  funnelLabel: "Воронка",
  noFunnel: "Без воронки",
  createFunnel: "Создать новую воронку",
  createFunnelHelp:
    "Воронки откроются в новой вкладке. После создания вернитесь сюда.",
  funnelLoadError: "Не удалось загрузить воронки.",
  providerIdentity: "Подключаемый канал",
  connectSuccess: "Канал подключён",
  connectFailed: "Не удалось подключить канал.",
  saveSuccess: "Настройки канала сохранены",
  saveFailed: "Не удалось сохранить настройки канала.",
  checkSuccess: "Подключение работает",
  checkFailed: "Проверка показала проблему с подключением.",
  refreshSuccess: "Информация о канале обновлена",
  refreshFailed: "Не удалось обновить информацию о канале.",
  disconnectSuccess: "Канал отключён",
  disconnectFailed: "Не удалось отключить канал.",
  deleteSuccess: "Канал удалён",
  deleteFailed: "Не удалось удалить канал.",
  breadcrumb: "Каналы",
  missingChannel: "Канал не найден",
  backToChannels: "Вернуться к каналам",
  channelInfo: "Информация о канале",
  providerName: "Название у провайдера",
  externalId: "ID у провайдера",
  noProviderImage: "Без аватара",
  configuration: "Настройки",
  channelSections: "Разделы канала",
  eventTrace: "Трейс событий",
  traceDescription:
    "Только принятые и сохранённые события вебхука. Отклонённые запросы и повторные доставки здесь не отображаются.",
  traceRefresh: "Обновить события",
  traceRefreshing: "Обновляем…",
  traceUpdatedAt: "Обновлено: {{date}}",
  traceLoading: "Загружаем события…",
  traceLoadError: "Не удалось загрузить события канала.",
  traceEmpty: "Сохранённых событий пока нет.",
  traceLoadMore: "Показать ещё",
  traceReceivedAt: "Получено",
  traceType: "Тип события",
  traceStatus: "Статус обработки",
  traceStatuspending: "Ожидает обработки",
  traceStatusRetry: "Повтор запланирован",
  traceStatusprocessed: "Обработано",
  traceStatusunsupported: "Не поддерживается",
  traceStatusfailed: "Ошибка обработки",
  traceStatuslegacy: "Ожидает ручного запуска",
  traceAttempts: "Попыток обработки: {{count}}",
  traceProcessedAt: "Обработано: {{date}}",
  traceNextAttemptAt: "Следующая попытка: {{date}}",
  traceUnsupportedReason: "Причина пропуска — {{code}}",
  traceErrorCode: "Код ошибки: {{code}}",
  traceProviderEventId: "ID события у провайдера",
  traceEventId: "ID события в NEIRA",
  traceConnectionId: "ID подключения",
  traceFunnelAtReceipt: "ID воронки при получении",
  tracePayload: "Тело события",
  tracePayloadLoading: "Загружаем тело события…",
  tracePayloadError: "Не удалось загрузить тело события.",
  connection: "Подключение",
  connectionActive: "Доступ проверен, канал подключён.",
  connectionStopped:
    "Канал отключён. Чтобы получать события, переподключите его.",
  connectionNeedsReconnect:
    "Доступ или настройка канала изменились. Проверьте подключение или переподключите канал.",
  connectionPending: "Настройка подключения ещё выполняется.",
  connectionError:
    "Проверка выявила ошибку. Переподключите канал при необходимости.",
  lastChecked: "Проверено: {{date}}",
  save: "Сохранить",
  saving: "Сохраняем…",
  disconnectTitle: "Отключить канал?",
  disconnectDescription:
    "Мы остановим получение событий и удалим текущий доступ. Канал останется в списке и его можно будет переподключить.",
  disconnectConfirm: "Отключить",
  deleteTitle: "Удалить канал?",
  deleteDescription:
    "Канал исчезнет из активного списка, а доступ будет удалён. Его ID сохранится для истории и повторного подключения.",
  deleteConfirm: "Удалить канал",
  guideTitleTelegram: "Как подключить Telegram Bot",
  guideTitleVk: "Как подключить сообщество VK",
  guideTitleInstagram: "Как подключить Instagram Official",
  guideInstagram1:
    "Переключите профиль Instagram на профессиональный аккаунт. Это удобно сделать в мобильном приложении Instagram.",
  guideInstagramProfileLink: "Посмотреть инструкцию",
  guideInstagram2:
    "Проверьте в приложении Instagram, что в настройках сообщений включён доступ к сообщениям для подключённых инструментов.",
  guideInstagram3:
    "В NEIRA нажмите «Проверить подключение», войдите в Instagram и подтвердите запрашиваемые разрешения.",
  guideInstagram4:
    "Вернитесь в NEIRA, выберите воронку и нажмите «Подключить канал».",
  guideInstagramKazakhstanNotice:
    "* Интеграция с платформами Facebook и Instagram доступны для пользователей из Казахстана.",
  guideInstagramRussiaNotice:
    "** Социальные сети Instagram и Facebook запрещены в РФ. Решением суда от 21.03.2022 компания Meta признана экстремистской организацией на территории Российской Федерации.",
  guideTitleHh: "Как подключить HeadHunter",
  guideHh1:
    "Войдите в HeadHunter как менеджер нужного работодателя. Авторизуйте ваше приложение HH через OAuth и получите пользовательский access_token.",
  guideHh2:
    "Вставьте только значение access_token. Нажмите «Проверить подключение» и сверьте название компании и ID. При подключении NEIRA оформит подписку на события HH.",
  guideHh3:
    "Когда срок действия токена истечёт или доступ отзовут, переподключите канал с новым токеном того же пользователя.",
  guideTelegram1:
    "Откройте @BotFather в Telegram и создайте бота командой /newbot либо выберите существующего.",
  guideTelegram2: "Скопируйте токен API, который выдаст @BotFather.",
  guideTelegram3:
    "Вставьте токен в NEIRA и проверьте его. При завершении настройки действующий webhook этого бота переключится на NEIRA.",
  guideVk1: "В управлении сообществом VK включите «Сообщения сообщества».",
  guideVk2:
    "В разделе «Работа с API» создайте ключ сообщества с разрешениями «Сообщения сообщества» и «Управление сообществом».",
  guideVk3:
    "Скопируйте числовой ID сообщества и ключ в NEIRA. При подключении NEIRA настроит Callback-сервер. Если серверов несколько, проверьте старые подписки в VK: они могут продолжать получать события.",
  closeGuide: "Закрыть инструкцию",
  noticeClose: "Закрыть уведомление",
} as const;

const en = {
  title: "Communication channels",
  connect: "Connect channel",
  emptyTitle: "Connect your first channel",
  emptyDescription: "Choose a service to receive events from in NEIRA.",
  emptyReadOnlyTitle: "No channels yet",
  emptyReadOnlyDescription:
    "The workspace owner or an administrator can connect the first channel.",
  supportedNow:
    "Telegram Bot, Telegram Premium, VK, HeadHunter, and Whatsapp (Wazzup)",
  loading: "Loading channels…",
  loadError: "Could not load channels.",
  retry: "Retry",
  search: "Search channels",
  noResults: "No channels found",
  noResultsDescription: "Try a different search.",
  channel: "Channel",
  status: "Status",
  funnel: "Funnel",
  identifier: "Identifier",
  lastCheck: "Last check",
  neverChecked: "Not checked yet",
  notSelected: "Not selected",
  actions: "Channel actions",
  settings: "Settings",
  check: "Check connection",
  refresh: "Refresh information",
  reconnect: "Reconnect",
  reconnectTitle: "Reconnect channel",
  reconnectDescription:
    "Paste a valid token for this same channel. Its ID and history in NEIRA stay unchanged.",
  reconnectSubmit: "Reconnect",
  reconnecting: "Reconnecting…",
  disconnect: "Disconnect",
  delete: "Delete",
  active: "Active",
  disconnected: "Disconnected",
  needsReconnect: "Reconnect required",
  checking: "Checking",
  error: "Connection error",
  warning: "Needs attention",
  pending: "Connecting",
  archived: "Deleted",
  unavailable: "Unavailable",
  telegramBot: "Telegram Bot",
  telegramPremium: "Telegram Premium",
  instagramOfficial: "Instagram Official",
  instagramAccountType: "Account type",
  instagramOAuthPrompt: "Select Check connection to continue in Instagram.",
  instagramOAuthWaiting: "Complete authorization in the Instagram tab.",
  instagramOAuthTabUnavailable: "Couldn't open the Instagram tab. Try again.",
  instagramOAuthError: "Couldn't complete the Instagram connection.",
  instagramOAuthExpired:
    "The connection attempt expired. Open Instagram again.",
  instagramOAuthDenied: "The connection was cancelled in Instagram.",
  instagramDataTitle: "About the data we request",
  instagramPermissionsTitle: "Requested permissions",
  instagramPermissionBasic:
    "Access to basic profile information, including the ID, username, and account type.",
  instagramPermissionMessages:
    "Read and send messages through Instagram Direct.",
  instagramPermissionComments:
    "Access to comments, including Live comments and mentions in comments.",
  instagramDataPurposeTitle: "How NEIRA uses this data",
  instagramDataPurposeProfile: "Display available profile information.",
  instagramDataPurposeMessaging: "Support messaging and chatbot operation.",
  instagramDataPurposeIdentification:
    "Identify participants to personalize replies.",
  instagramDataPrivacy: "NEIRA Privacy Policy",
  instagramUnsubscribePending:
    "Channel disconnected. NEIRA will retry removing the Instagram subscription.",
  instagramMessage: "Incoming Direct message",
  instagramMessageEcho: "Outgoing Direct message",
  instagramMessageDeleted: "Direct message deleted",
  instagramPostback: "Direct button click",
  instagramComment: "Instagram comment",
  instagramLiveComment: "Instagram Live comment",
  premiumAccount: "Telegram account",
  premiumGetLink: "Get link",
  premiumNewLink: "Refresh link",
  premiumLink: "Connection link",
  premiumLinkLoading: "Getting the link…",
  premiumLinkExpiresAt: "Link expires at {{date}}",
  premiumCopyLink: "Copy link",
  premiumLinkCopied: "Link copied.",
  premiumLinkCopyFailed: "Could not copy the link.",
  premiumOpenTelegram: "Open Telegram",
  premiumWaitingTelegram:
    "Follow the bot’s instructions in Telegram. The connection status updates automatically.",
  premiumMissingPermissions: "Enable the missing permissions in Telegram.",
  premiumCanReply: "Reply to messages",
  premiumCanReadMessages: "Mark messages as read",
  premiumReady: "Verifying the Telegram connection…",
  premiumExpired: "This link has expired. Get a new one.",
  premiumCompleted: "Channel connected.",
  premiumStatusFailed: "Could not load the request status.",
  premiumRequestFailed: "Could not continue connecting. Try again.",
  premiumRetryVerification: "Retry verification",
  premiumReconnectAccount:
    "Open the link with the same Telegram account for “{{name}}”.",
  reconnectSuccess: "Channel reconnected",
  accountAlreadyConnected:
    "This account is already connected in another workspace. Disconnect it there first.",
  premiumChannelExists:
    "This channel already exists in this workspace. Reconnect it from the channel list.",
  premiumDisconnectDescription:
    "The channel stays in the list. You can revoke the bot’s access in Telegram settings.",
  vkCommunity: "VK Community",
  headHunter: "HeadHunter",
  hhEmployer: "Employer on HeadHunter",
  hhUserId: "HH user ID",
  hhEmployerId: "Employer ID",
  hhMessaging:
    "New text messages from candidates appear in Messages. Reply yourself or connect an agent. NEIRA can only send text to HeadHunter.",
  hhNamePlaceholder: "For example, Recruiting",
  hhToken: "HH manager OAuth token",
  hhTokenPlaceholder: "Paste access_token without Bearer",
  hhReconnectDescription:
    "Sign in as the same manager for the same employer. Your channel ID, funnel and history will stay the same.",
  hhOAuthChecking: "Checking whether hh.ru sign-in is available…",
  hhOAuthDescription:
    "Sign in to hh.ru as the employer’s manager and allow NEIRA to access chats. When you return, check the company and confirm the connection.",
  hhOAuthSignIn: "Sign in with hh.ru",
  hhOAuthReview: "Confirm the HeadHunter connection",
  hhOAuthReconnect:
    "Check the company and manager account. The channel name and funnel will stay the same.",
  hhOAuthManual: "Enter a token manually",
  hhOAuthHideManual: "Hide token entry",
  hhOAuthUnavailable:
    "Sign-in with hh.ru is not configured. You can connect with a manager’s token.",
  hhOAuthStatusError:
    "Could not check whether hh.ru sign-in is available. You can enter a token manually.",
  hhOAuthStorage:
    "Your browser blocked storage for this tab. Enable site storage or enter a token manually.",
  hhOAuthFailed:
    "Could not complete sign-in with hh.ru. Start the connection again.",
  hhOAuthExpired:
    "This link expired, was already used, or was opened in a different tab. Start the connection again.",
  hhOAuthDenied:
    "You declined access to HeadHunter. The channel was left unchanged.",
  hhOAuthContextChanged:
    "The account or workspace changed. Return to the original workspace and start again.",
  hhOAuthIdentityChanged:
    "You signed in with a different account or chose another employer. Reconnect with the original manager account.",
  hhOAuthRestart: "Start again",
  hhOAuthReturn: "Back to channel",
  hhFunnelOptional:
    "Choose a funnel to track candidate inquiries by stage and set up follow-ups. You can continue without a funnel.",
  hhKeepFunnel: "Leave unchanged",
  hhKeepFunnelHint:
    "By default, a new channel starts without a funnel and an existing channel keeps its previous funnel.",
  hhMissingPermissions:
    "Check that the manager and the HeadHunter app have access to employer chats and events.",
  hhWebhookConflict:
    "Could not subscribe to HH events. Check whether this user already has another subscription in the same app.",
  hhRequestTimeout:
    "HeadHunter is taking longer than expected. Check the channel status in the list before trying again.",
  connectionInProgress:
    "A connection is already in progress. Wait for it to finish and check the status in the channel list.",
  whatsappWazzup: "Whatsapp (Wazzup)",
  wazzupChooseAccount: "Choose a Wazzup account",
  wazzupAccountActions: "Actions for the {{name}} account",
  wazzupCheckInactive:
    "The Wazzup account is inactive. Check the API key and its permissions.",
  wazzupCheckFailed: "Could not check the Wazzup connection.",
  wazzupChannelAvailable: "The channel is active in Wazzup.",
  wazzupChannelMissing: "The channel is unavailable in this Wazzup account.",
  wazzupChannelInactive: "The channel is inactive in Wazzup.",
  wazzupChannelDisconnectDescription:
    "NEIRA will stop receiving events for this channel. The channel stays in the list and can be reconnected.",
  wazzupChannelDeleteDescription:
    "The channel will disappear from the list, and NEIRA will stop receiving its events. Conversation history is kept.",
  wazzupAddAccount: "Connect a new account",
  wazzupAccount: "Wazzup account",
  wazzupSetupTitle: "Connect a Wazzup account",
  wazzupApiKey: "API key",
  wazzupApiKeyHint:
    "The API key grants access to the Wazzup account. Do not share or publish it.",
  wazzupApiKeyPreview: "API key preview",
  wazzupApiKeySaved: "API key saved",
  wazzupApiKeyPlaceholder: "Enter your Wazzup API key",
  wazzupNewKeyPlaceholder: "New Wazzup API key",
  wazzupShowKey: "Show API key",
  wazzupHideKey: "Hide API key",
  wazzupReplaceKey: "Change API key",
  wazzupKeyReplaced: "API key updated.",
  wazzupManage: "Manage Wazzup account",
  wazzupAccountLoadError: "Could not load Wazzup accounts.",
  wazzupMissingAccount: "Wazzup account not found.",
  wazzupChannels: "Channels",
  wazzupRefreshChannels: "Refresh channel list",
  wazzupChannelsLoadError: "Could not load Wazzup channels.",
  wazzupNoChannels: "This Wazzup account has no WhatsApp channels.",
  wazzupChooseChannel: "Connect channel {{name}}",
  wazzupUnknownNumber: "Number unavailable",
  wazzupUnpaid: "Payment required",
  wazzupInactive: "Inactive",
  wazzupChannelUnavailable: "Unavailable in Wazzup",
  wazzupMissingSelection:
    "Channels unavailable in Wazzup will be disconnected when you save.",
  wazzupSelectionSaved: "Channel selection saved.",
  wazzupSaveFailed: "Could not save the channel selection.",
  wazzupCreateFailed: "Could not connect the Wazzup account.",
  wazzupReplaceFailed: "Could not change the API key.",
  wazzupInvalidKey: "Invalid Wazzup API key. Check the key and try again.",
  wazzupKeyPermissions:
    "Wazzup rejected the request. Check the API key's permissions.",
  wazzupKeyMissingChannels:
    "The new key must have access to all selected channels.",
  wazzupIdentityUnverified:
    "Could not verify that the key belongs to this account. Create a new connection.",
  wazzupStaleSelection: "The channel list changed. Refresh it and try again.",
  wazzupChannelAlreadySelected:
    "The channel is already selected in another Wazzup account in this workspace.",
  wazzupWebhookReconnect: "Reconnect webhook",
  wazzupWebhookUpdated: "Wazzup webhook updated.",
  wazzupWebhookUpdateFailed: "Could not reconnect the Wazzup webhook.",
  wazzupWebhookTestFailed:
    "Wazzup could not verify the webhook. Check that the public NEIRA address is reachable and try again.",
  wazzupDelete: "Delete connection",
  wazzupDeleteTitle: "Delete the Wazzup connection?",
  wazzupDeleteDescription:
    "The “{{name}}” account will be deleted and its channels will be removed from the list. Conversation history will be kept.",
  wazzupDeleteFailed: "Could not delete the Wazzup connection.",
  wazzupDeleteSuccess: "Wazzup connection deleted",
  guideTitleWazzup: "Connect a Whatsapp (Wazzup) channel",
  guideWazzup1: "Sign in to Wazzup and open Integrations.",
  guideWazzup2: "Choose API and copy the API key.",
  guideWazzup3:
    "Fill in Name in NEIRA, paste the API key and click Check connection.",
  guideWazzup4: "Choose one WhatsApp channel and click Connect a channel.",
  guideImportant: "Important",
  guideWazzupWarning:
    "The API key grants access to all channels in the Wazzup account. Keep it private.",
  connectTitle: "Connect a channel",
  choose: "Choose channel",
  setup: "Setup",
  connectFunnel: "Connect funnel",
  back: "Back",
  continue: "Continue",
  cancel: "Cancel",
  create: "Connect channel",
  connecting: "Connecting channel…",
  checkingConnection: "Checking connection…",
  refreshing: "Refreshing information…",
  chooseTitle: "Choose a channel",
  setupTitle: "Channel setup",
  howConnect: "How to connect?",
  channelName: "Name in NEIRA",
  namePlaceholder: "For example, Main bot",
  telegramToken: "Telegram bot token",
  vkToken: "VK community access key",
  telegramTokenPlaceholder: "Paste the token from @BotFather",
  vkTokenPlaceholder: "Paste the community access key",
  vkGroupId: "VK community ID",
  vkGroupIdPlaceholder: "For example, 123456789",
  invalidGroupId: "Enter the numeric VK community ID.",
  invalidVkCommunity:
    "The VK community was not found or the key belongs to another community. Check the ID and key.",
  secretHint:
    "The token grants access to the channel. Do not share or publish it.",
  validate: "Check connection",
  validating: "Checking…",
  requiredName: "Enter a channel name.",
  requiredToken: "Enter an access token.",
  validationFailed: "Could not check the connection. Please try again.",
  invalidToken: "Invalid token. Check it and try again.",
  missingPermissions: "Insufficient access. Check the token permissions.",
  providerRejected:
    "The service rejected the request. Check the channel settings.",
  vkMissingPermissions:
    "The key lacks permissions. Check VK permissions and create a new key.",
  providerUnavailable:
    "Could not reach the channel provider right now. Please try again later.",
  webhookSetupFailed:
    "Could not configure event delivery at the provider. Please try again later.",
  invalidFunnel: "The selected funnel is unavailable. Choose another one.",
  webhookReplaced:
    "The event delivery address changed at the provider. Reconnect this channel.",
  connectionSuperseded:
    "A newer connection replaced this attempt. Check the channel and try again if needed.",
  webhookRemovalFailed:
    "The channel is disconnected in NEIRA, but its webhook could not be removed at the provider. Check the provider settings.",
  funnelDeleted:
    "The linked funnel was deleted, so this channel stopped. Reconnect it to resume operation.",
  channelIdentityChanged:
    "This token belongs to another channel. Check it and reconnect the original channel.",
  validated: "Access confirmed. You can choose a funnel.",
  funnelTitle: "Connect a funnel",
  funnelOptional:
    "This step is optional. Select a funnel if you want to collect inquiries from this channel later. You can leave a personal bot without a funnel.",
  premiumFunnelOptional:
    "Choosing a funnel is optional. NEIRA will use it when Telegram Premium messaging becomes available.",
  funnelLabel: "Funnel",
  noFunnel: "No funnel",
  createFunnel: "Create a funnel",
  createFunnelHelp:
    "Funnels open in a new tab. Return here after creating one.",
  funnelLoadError: "Could not load funnels.",
  providerIdentity: "Channel to connect",
  connectSuccess: "Channel connected",
  connectFailed: "Could not connect the channel.",
  saveSuccess: "Channel settings saved",
  saveFailed: "Could not save channel settings.",
  checkSuccess: "Connection works",
  checkFailed: "The connection check found a problem.",
  refreshSuccess: "Channel information refreshed",
  refreshFailed: "Could not refresh channel information.",
  disconnectSuccess: "Channel disconnected",
  disconnectFailed: "Could not disconnect the channel.",
  deleteSuccess: "Channel deleted",
  deleteFailed: "Could not delete the channel.",
  breadcrumb: "Channels",
  missingChannel: "Channel not found",
  backToChannels: "Back to channels",
  channelInfo: "Channel information",
  providerName: "Name at provider",
  externalId: "Provider ID",
  noProviderImage: "No avatar",
  configuration: "Settings",
  channelSections: "Channel sections",
  eventTrace: "Event trace",
  traceDescription:
    "Only accepted and saved webhook events appear here. Rejected requests and duplicate deliveries are not shown.",
  traceRefresh: "Refresh events",
  traceRefreshing: "Refreshing…",
  traceUpdatedAt: "Updated: {{date}}",
  traceLoading: "Loading events…",
  traceLoadError: "Could not load channel events.",
  traceEmpty: "No saved events yet.",
  traceLoadMore: "Show more",
  traceReceivedAt: "Received",
  traceType: "Event type",
  traceStatus: "Processing status",
  traceStatuspending: "Pending",
  traceStatusRetry: "Retry scheduled",
  traceStatusprocessed: "Processed",
  traceStatusunsupported: "Unsupported",
  traceStatusfailed: "Processing failed",
  traceStatuslegacy: "Awaiting manual replay",
  traceAttempts: "Processing attempts: {{count}}",
  traceProcessedAt: "Processed: {{date}}",
  traceNextAttemptAt: "Next attempt: {{date}}",
  traceUnsupportedReason: "Skipped because of {{code}}",
  traceErrorCode: "Error code: {{code}}",
  traceProviderEventId: "Provider event ID",
  traceEventId: "NEIRA event ID",
  traceConnectionId: "Connection ID",
  traceFunnelAtReceipt: "Funnel ID at receipt",
  tracePayload: "Event payload",
  tracePayloadLoading: "Loading event payload…",
  tracePayloadError: "Could not load the event payload.",
  connection: "Connection",
  connectionActive: "Access verified. Channel connected.",
  connectionStopped: "Channel disconnected. Reconnect to receive events.",
  connectionNeedsReconnect:
    "Access or channel settings changed. Check or reconnect this channel.",
  connectionPending: "Connection setup is still in progress.",
  connectionError: "The check found an error. Reconnect if needed.",
  lastChecked: "Checked: {{date}}",
  save: "Save",
  saving: "Saving…",
  disconnectTitle: "Disconnect channel?",
  disconnectDescription:
    "We will stop receiving events and remove the current access. The channel stays in your list and can be reconnected.",
  disconnectConfirm: "Disconnect",
  deleteTitle: "Delete channel?",
  deleteDescription:
    "The channel leaves the active list and its access is removed. Its ID remains for history and reconnection.",
  deleteConfirm: "Delete channel",
  guideTitleTelegram: "How to connect Telegram Bot",
  guideTitleVk: "How to connect a VK Community",
  guideTitleInstagram: "How to connect Instagram Official",
  guideInstagram1:
    "Switch your Instagram profile to a professional account. You can do this in the Instagram mobile app.",
  guideInstagramProfileLink: "View instructions",
  guideInstagram2:
    "In the Instagram app, check that connected tools are allowed to access messages in your messaging settings.",
  guideInstagram3:
    "In NEIRA, select Check connection, sign in to Instagram, and grant the requested permissions.",
  guideInstagram4:
    "Return to NEIRA, choose a funnel, and select Connect channel.",
  guideInstagramKazakhstanNotice:
    "* Facebook and Instagram integrations are available to users in Kazakhstan.",
  guideInstagramRussiaNotice:
    "** Instagram and Facebook are banned in Russia. On March 21, 2022, a court ruled that Meta is an extremist organization in the Russian Federation.",
  guideTitleHh: "How to connect HeadHunter",
  guideHh1:
    "Sign in to HeadHunter as a manager for the employer you want to connect. Authorize your HH app via OAuth to get a user access_token.",
  guideHh2:
    "Paste just the access_token value. Select Check connection and verify the company name and IDs. NEIRA will subscribe to HH events when you connect the channel.",
  guideHh3:
    "When the token expires or access is revoked, reconnect the channel with a new token for the same user.",
  guideTelegram1:
    "Open @BotFather in Telegram and create a bot with /newbot, or choose an existing bot.",
  guideTelegram2: "Copy the API token provided by @BotFather.",
  guideTelegram3:
    "Paste the token into NEIRA and check it. Finishing setup switches this bot's current webhook to NEIRA.",
  guideVk1: "Enable community messages in VK community management.",
  guideVk2:
    "Under API usage, create a community key with Messages and Community management permissions.",
  guideVk3:
    "Copy the numeric community ID and key into NEIRA. NEIRA configures a Callback server during connection. If several servers exist, check their subscriptions in VK: older servers may still receive events.",
  closeGuide: "Close guide",
  noticeClose: "Dismiss notification",
} satisfies Record<keyof typeof ru, string>;

export const channelsTranslations = { ru, en } as const;
