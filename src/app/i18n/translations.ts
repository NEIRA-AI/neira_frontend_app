const ru = {
  loading: "Загрузка…",
  sessionUnavailableTitle: "Не удалось проверить сеанс",
  sessionUnavailableDescription:
    "Не удалось определить, активен ли ваш сеанс. Попробуйте ещё раз.",
  retrySession: "Повторить попытку",
  toastRegion: "Уведомления",
  dismissToast: "Закрыть уведомление",
} as const;

const en = {
  loading: "Loading…",
  sessionUnavailableTitle: "Could not check your session",
  sessionUnavailableDescription:
    "We could not determine whether your session is active. Please try again.",
  retrySession: "Try again",
  toastRegion: "Notifications",
  dismissToast: "Dismiss notification",
} satisfies Record<keyof typeof ru, string>;

export const appTranslations = { ru, en } as const;
