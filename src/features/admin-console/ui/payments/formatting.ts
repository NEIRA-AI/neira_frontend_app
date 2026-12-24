export function supportsTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat("en", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function dateTime(
  value: string | null,
  locale: string | undefined,
  timeZone?: string,
) {
  if (value && timeZone && !supportsTimeZone(timeZone))
    return new Date(value).toISOString();
  return value
    ? new Date(value).toLocaleString(locale, {
        dateStyle: "short",
        timeStyle: "short",
        timeZone,
      })
    : "—";
}

export function money(kopecks: number, locale: string | undefined) {
  return (kopecks / 100).toLocaleString(locale, {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: kopecks % 100 ? 2 : 0,
  });
}
