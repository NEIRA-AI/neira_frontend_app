import { isAxiosError } from "axios";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Switch } from "@/shared/ui/switch";

import type {
  NotificationPreferences,
  NotificationPreferencesUpdate,
  NotificationSettings,
} from "../api/notification-settings-api";
import { useSaveNotificationSettings } from "../model/use-save-notification-settings";

const channels = [
  "in_app",
  "email",
  "telegram",
] as const satisfies ReadonlyArray<keyof NotificationPreferences>;
const events = [
  "workspace_invitation",
  "channel_reconnect_required",
  "channel_access_restored",
] as const satisfies ReadonlyArray<
  keyof NotificationPreferences["in_app"]["events"]
>;

export function NotificationDeliveryForm({
  onReload,
  settings,
  userId,
}: {
  onReload: () => Promise<boolean>;
  settings: NotificationSettings;
  userId: string;
}) {
  const { t } = useTranslation("notifications");
  const save = useSaveNotificationSettings(userId);
  const [draft, setDraft] = useState<NotificationPreferencesUpdate | null>(
    null,
  );
  const preferences = draft?.preferences ?? settings.preferences;
  const changed = channels.some(
    (channel) =>
      preferences[channel].enabled !== settings.preferences[channel].enabled ||
      events.some(
        (event) =>
          preferences[channel].events[event] !==
          settings.preferences[channel].events[event],
      ),
  );
  const conflict =
    draft !== null &&
    (draft.expected_revision !== settings.revision ||
      (isAxiosError(save.error) && save.error.response?.status === 409));
  const disabled = save.isPending || conflict;
  const channelAvailable = {
    in_app: true,
    email: settings.email_available,
    telegram:
      settings.telegram.available && Boolean(settings.telegram.connected_at),
  };

  function changeChannel(
    channel: keyof NotificationPreferences,
    next: NotificationPreferences[typeof channel],
  ) {
    save.reset();
    setDraft({
      expected_revision: draft?.expected_revision ?? settings.revision,
      preferences: { ...preferences, [channel]: next },
    });
  }

  async function submit() {
    if (!draft || !changed || disabled) return;
    try {
      await save.mutateAsync(draft);
      setDraft(null);
    } catch {
      // Keep edits available for a retry after a delivery settings error.
    }
  }

  async function reload() {
    if (await onReload()) {
      save.reset();
      setDraft(null);
    }
  }

  return (
    <form
      aria-labelledby="notification-delivery-title"
      className="rounded-2xl border border-line bg-surface"
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <div className="px-4 py-4 sm:px-6 sm:py-5">
        <h2
          className="text-lg font-semibold text-ink"
          id="notification-delivery-title"
        >
          {t("deliveryChannels")}
        </h2>
        <p className="mt-1 text-sm break-words text-muted">
          {settings.email_available ? (
            <>
              {t("emailDestination")}{" "}
              <span className="text-ink">{settings.email}</span>
            </>
          ) : (
            t("emailUnavailable")
          )}
        </p>
      </div>
      <table className="w-full table-fixed border-collapse text-sm">
        <colgroup>
          <col />
          {channels.map((channel) => (
            <col className="w-16 sm:w-28 lg:w-36" key={channel} />
          ))}
        </colgroup>
        <thead className="border-y border-line bg-page/55">
          <tr>
            <th
              className="py-3 pl-4 text-left font-medium text-muted sm:pl-6"
              scope="col"
            >
              {t("deliveryEvent")}
            </th>
            {channels.map((channel) => (
              <th
                className="px-1 py-3 font-medium text-ink"
                key={channel}
                scope="col"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="grid min-h-8 place-items-center text-xs leading-tight sm:min-h-5 sm:text-sm">
                    {t(channel)}
                  </span>
                  <Switch
                    checked={
                      channelAvailable[channel] && preferences[channel].enabled
                    }
                    className="aria-[checked=false]:bg-ink-50"
                    disabled={disabled || !channelAvailable[channel]}
                    label={t("channelSwitchLabel", { channel: t(channel) })}
                    onCheckedChange={(enabled) =>
                      changeChannel(channel, {
                        ...preferences[channel],
                        enabled,
                      })
                    }
                  />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {events.map((event) => (
            <tr key={event}>
              <th
                className="py-3 pr-1 pl-4 text-left text-xs font-medium break-words text-ink sm:pr-4 sm:pl-6 sm:text-sm"
                scope="row"
              >
                {t(event)}
              </th>
              {channels.map((channel) => (
                <td key={channel}>
                  <label className="grid min-h-12 place-items-center has-[:enabled]:cursor-pointer has-[:enabled]:hover:bg-subtle/60">
                    <input
                      aria-label={t("eventCheckboxLabel", {
                        event: t(event),
                        channel: t(channel),
                      })}
                      checked={preferences[channel].events[event]}
                      className="size-4 accent-brand-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-40"
                      disabled={
                        disabled ||
                        !channelAvailable[channel] ||
                        !preferences[channel].enabled
                      }
                      onChange={(change) =>
                        changeChannel(channel, {
                          ...preferences[channel],
                          events: {
                            ...preferences[channel].events,
                            [event]: change.target.checked,
                          },
                        })
                      }
                      type="checkbox"
                    />
                  </label>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line px-4 py-4 sm:px-6">
        {conflict ? (
          <p className="mr-auto max-w-prose text-sm text-danger" role="alert">
            {t("settingsConflict")}
          </p>
        ) : save.isError ? (
          <p className="mr-auto text-sm text-danger" role="alert">
            {t("settingsSaveError")}
          </p>
        ) : (
          save.isSuccess &&
          !changed && (
            <p className="mr-auto text-sm text-success-ink" role="status">
              {t("settingsSaved")}
            </p>
          )
        )}
        {conflict ? (
          <Button onClick={() => void reload()} variant="outline">
            {t("reloadSettings")}
          </Button>
        ) : (
          <Button
            aria-busy={save.isPending}
            disabled={disabled || !changed}
            type="submit"
          >
            {t("saveSettings")}
          </Button>
        )}
      </div>
    </form>
  );
}
