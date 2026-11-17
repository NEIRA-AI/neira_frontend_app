import { useTranslation } from "react-i18next";

import type { GoogleCalendarOAuthOutcome } from "../api/tools-api";
import { useGoogleCalendarConnection } from "../model/use-google-calendar-connection";
import { GoogleCalendarAccount } from "./google-calendar-account";

export function GoogleCalendarConnectionPanel({
  workspaceId,
  oauthOutcome,
}: {
  workspaceId: string;
  oauthOutcome?: GoogleCalendarOAuthOutcome;
}) {
  const { t } = useTranslation("tools");
  const connection = useGoogleCalendarConnection(workspaceId);
  const calendars = connection.data?.calendars ?? [];

  return (
    <div className="mb-6 space-y-5 border-b border-line pb-5">
      <GoogleCalendarAccount
        connection={connection}
        oauthOutcome={oauthOutcome}
        workspaceId={workspaceId}
      />
      {connection.data?.status === "connected" && !connection.isError && (
        <section aria-labelledby="google-calendar-list-title">
          <h3 className="text-sm font-semibold" id="google-calendar-list-title">
            {t("googleCalendar.calendars")}
          </h3>
          {calendars.length === 0 ? (
            <p className="mt-3 text-sm text-muted-strong">
              {t("googleCalendar.empty")}
            </p>
          ) : (
            <ul className="mt-2 max-h-64 divide-y divide-line overflow-y-auto">
              {calendars.map((calendar) => (
                <li className="py-3" key={calendar.id}>
                  <p className="break-words text-sm font-medium">
                    {calendar.name}
                  </p>
                  <p className="mt-1 break-words text-xs leading-5 text-muted-strong">
                    {[
                      calendar.primary ? t("googleCalendar.primary") : null,
                      t(`googleCalendar.role_${calendar.access_role}`),
                      calendar.timezone,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
