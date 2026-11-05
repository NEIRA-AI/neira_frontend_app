import { russianTimezoneNames } from "../i18n/timezone-names";

export function timezoneLabel(timezone: string, locale: string) {
  const now = new Date();
  try {
    const shortName = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      timeZoneName: "shortGeneric",
    })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")?.value;
    const cityName = locale.startsWith("ru")
      ? russianTimezoneNames[timezone]
      : undefined;
    const name =
      cityName ??
      (shortName && !shortName.startsWith("GMT")
        ? shortName
        : new Intl.DateTimeFormat(locale, {
            timeZone: timezone,
            timeZoneName: "longGeneric",
          })
            .formatToParts(now)
            .find((part) => part.type === "timeZoneName")?.value);
    const offset = new Intl.DateTimeFormat("en", {
      timeZone: timezone,
      timeZoneName: "longOffset",
    })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")
      ?.value.replace("GMT", "UTC");
    return {
      name: name && !name.startsWith("GMT") ? name : timezone,
      offset: offset ?? "",
    };
  } catch {
    // The server may know a newer IANA zone than the browser's Intl database.
    return { name: timezone, offset: "" };
  }
}
