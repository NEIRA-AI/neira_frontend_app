import type { LocalizedToolText } from "../api/tools-api";

export function toolText(text: LocalizedToolText, language?: string) {
  return (language ?? "ru").startsWith("ru") ? text.ru : text.en;
}
