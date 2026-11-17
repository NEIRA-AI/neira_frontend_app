import { Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import type { GoogleCalendarRead } from "@/features/tools";
import { TimezoneSelect } from "@/features/workspaces";
import { Button } from "@/shared/ui/button";

function timezoneLabel(date: Date, timezone: string) {
  try {
    const offset = new Intl.DateTimeFormat("en", {
      timeZone: timezone,
      timeZoneName: "longOffset",
    })
      .formatToParts(date)
      .find((part) => part.type === "timeZoneName")?.value;
    return offset
      ? `(${offset === "GMT" ? "GMT+00:00" : offset}) ${timezone}`
      : timezone;
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return timezone;
  }
}

function localTime(date: Date, timezone: string, locale: string | undefined) {
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      weekday: "short",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(date);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return undefined;
  }
}

export function AgentGoogleCalendarClock({
  timezone,
  calendars,
  hasOverride,
  disabled,
  onTimezoneChange,
}: {
  timezone?: string;
  calendars: GoogleCalendarRead[];
  hasOverride: boolean;
  disabled: boolean;
  onTimezoneChange: (value: string | null) => void;
}) {
  const { t, i18n } = useTranslation("tools");
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(timer);
  }, []);
  const businessNow =
    timezone && localTime(now, timezone, i18n.resolvedLanguage);
  const several = calendars.length > 1;
  const heading = t(
    several
      ? "googleCalendar.calendarTimezones"
      : "googleCalendar.calendarTimezone",
  );

  return (
    <>
      {timezone && (
        <section
          aria-label={t("googleCalendar.businessTimezone")}
          className="space-y-2"
        >
          <h3 className="text-sm font-semibold">
            {t("googleCalendar.businessTimezone")}
          </h3>
          <TimezoneSelect
            ariaLabel={t("googleCalendar.businessTimezone")}
            className="min-h-11 rounded-[10px] border-ink-20"
            disabled={disabled}
            onValueChange={onTimezoneChange}
            timezone={timezone}
            valueLabel={timezoneLabel(now, timezone)}
          />
          {businessNow && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-muted">
              <Clock3 aria-hidden="true" className="size-4 shrink-0" />
              <span>
                {t("googleCalendar.bookingTimeNow")}{" "}
                <strong className="font-semibold text-ink tabular-nums">
                  {businessNow}
                </strong>
              </span>
            </p>
          )}
          <p className="text-[13px] leading-5 text-muted">
            {t("googleCalendar.timezoneHint")}
          </p>
          {hasOverride && (
            <Button
              className="min-h-0 px-0 py-1 text-[13px] text-brand-strong"
              disabled={disabled}
              onClick={() => onTimezoneChange(null)}
              size="sm"
              variant="ghost"
            >
              {t("googleCalendar.timezoneDefault")}
            </Button>
          )}
        </section>
      )}
      {calendars.length > 0 && (
        <section aria-label={heading} className="space-y-2">
          <h3 className="text-sm font-semibold">{heading}</h3>
          <div className="space-y-2">
            {calendars.map((calendar) => (
              <div key={calendar.id}>
                {several && (
                  <p className="mb-1.5 text-[13px] text-muted break-words">
                    {calendar.name}
                  </p>
                )}
                <div
                  className="flex min-h-11 items-center justify-between gap-3 rounded-[10px] border border-dashed border-ink-20 bg-subtle/40 px-3 py-2.5 text-sm text-muted"
                  title={
                    calendar.timezone
                      ? localTime(now, calendar.timezone, i18n.resolvedLanguage)
                      : undefined
                  }
                >
                  <span className="min-w-0 break-words">
                    {calendar.timezone
                      ? timezoneLabel(now, calendar.timezone)
                      : t("googleCalendar.calendarTimeUnknown")}
                  </span>
                  <span className="shrink-0 text-xs">
                    {t("googleCalendar.fromGoogle")}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[13px] leading-5 text-muted">
            {t("googleCalendar.calendarsTimeHint")}
          </p>
        </section>
      )}
    </>
  );
}
