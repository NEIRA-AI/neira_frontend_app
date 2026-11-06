import { isAxiosError } from "axios";
import { agentsLiveTranslations } from "../i18n/live-translations";

export function liveErrorKey(error: unknown) {
  const code =
    typeof error === "string"
      ? error
      : isAxiosError(error)
        ? error.response?.data?.detail?.code
        : null;
  const known =
    typeof code === "string" &&
    Object.hasOwn(agentsLiveTranslations.ru.errors, code)
      ? (code as keyof typeof agentsLiveTranslations.ru.errors)
      : "generic";
  return `errors.${known}` as const;
}

export function liveDate(value: string, language: string, timezone?: string) {
  return new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: timezone,
  }).format(new Date(value));
}
