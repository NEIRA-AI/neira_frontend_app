import { useTranslation } from "react-i18next";

import type { ToolSelection } from "@/features/tools";

type Channels = NonNullable<ToolSelection["notification_channels"]>;
const allChannels: Channels = ["in_app", "email", "telegram"];

export function NotificationDeliveryChannels({
  value,
  onChange,
  disabled,
  test = false,
}: {
  value: Channels | null | undefined;
  onChange: (channels: Channels | null) => void;
  disabled: boolean;
  test?: boolean;
}) {
  const { t } = useTranslation("tools");
  const selected = value ?? allChannels;

  return (
    <fieldset className="min-w-0" disabled={disabled}>
      <legend className="text-sm font-semibold">{t("deliveryChannels")}</legend>
      {test && (
        <p className="mt-1.5 text-xs leading-5 text-muted-strong">
          {t("testNotification")}
        </p>
      )}
      <div className="mt-2 divide-y divide-line">
        {allChannels.map((channel) => (
          <label
            className="flex min-h-10 cursor-pointer items-center justify-between gap-3 py-2 text-sm has-disabled:cursor-not-allowed has-disabled:text-muted"
            key={channel}
          >
            <span className="min-w-0">
              {t(`delivery.${channel}`)}
              {channel === "telegram" && (
                <span className="mt-0.5 block text-xs leading-5 text-muted-strong">
                  {t("delivery.telegramHint")}
                </span>
              )}
            </span>
            <input
              type="checkbox"
              className="size-4 shrink-0 cursor-pointer accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed"
              checked={selected.includes(channel)}
              onChange={(event) => {
                const next = allChannels.filter((item) =>
                  item === channel
                    ? event.target.checked
                    : selected.includes(item),
                );
                onChange(next.length === allChannels.length ? null : next);
              }}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
