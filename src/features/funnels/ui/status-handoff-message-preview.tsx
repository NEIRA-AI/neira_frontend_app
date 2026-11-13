import { Mail, Send } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

const previewChannels = [
  { key: "telegram", label: "handoffTelegram" },
  { key: "email", label: "handoffEmail" },
] as const;

type PreviewChannel = (typeof previewChannels)[number]["key"];

export function StatusHandoffMessagePreview({
  emailSubject,
  message,
  telegramGroup,
}: {
  emailSubject: string;
  message: string;
  telegramGroup: boolean;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const [channel, setChannel] = useState<PreviewChannel>("telegram");
  const content = message.trim() ? message : t("handoffEmptyMessage");

  return (
    <aside aria-labelledby={`${id}-title`} className="grid min-w-0 gap-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-sm font-semibold" id={`${id}-title`}>
          {t("handoffPreview")}
        </h3>
        <span className="text-xs text-ink-70">{t("handoffSample")}</span>
      </div>
      <fieldset className="grid min-w-0 grid-cols-2 gap-0.5 rounded-lg border border-line bg-subtle/50 p-0.5">
        <legend className="sr-only">{t("handoffPreviewChannel")}</legend>
        {previewChannels.map(({ key, label }) => (
          <label className="relative min-w-0 cursor-pointer" key={key}>
            <input
              checked={channel === key}
              className="peer sr-only"
              name={id}
              onChange={() => setChannel(key)}
              type="radio"
              value={key}
            />
            <span className="grid min-h-9 place-items-center rounded-md px-2 py-1 text-center text-xs font-medium text-ink-70 transition-colors hover:text-ink peer-checked:bg-surface peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-brand">
              {t(label)}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="overflow-clip rounded-2xl border border-line">
        <div
          className={cn(
            "flex w-full items-start motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out",
            channel === "email" && "-translate-x-full",
          )}
        >
          <div
            aria-hidden={channel !== "telegram"}
            className="w-full min-w-0 shrink-0"
          >
            <div className="flex items-center gap-2.5 border-b border-line px-3.5 py-3">
              <Send aria-hidden="true" className="size-4 shrink-0 text-muted" />
              <p className="text-sm font-semibold">
                {t(
                  telegramGroup
                    ? "handoffSampleGroup"
                    : "handoffSamplePersonal",
                )}
              </p>
            </div>
            <div className="bg-success-soft p-3">
              <div className="rounded-xl rounded-bl-sm border border-line bg-surface px-3 py-2.5">
                <p className="mb-1 text-xs font-semibold text-brand-strong">
                  Neira Bot
                </p>
                <p className="text-sm leading-5 wrap-anywhere whitespace-pre-wrap">
                  {content}
                </p>
                <p className="mt-1.5 text-right text-xs text-ink-70 tabular-nums">
                  {t("handoffSampleTime")}
                </p>
              </div>
            </div>
          </div>
          <div
            aria-hidden={channel !== "email"}
            className="w-full min-w-0 shrink-0"
          >
            <div className="border-b border-line bg-subtle/45 px-3.5 py-3">
              <p className="text-sm font-semibold wrap-anywhere">
                {emailSubject.trim() || t("handoffEmailNoSubject")}
              </p>
              <div className="mt-2 flex items-start gap-2.5 text-xs leading-5">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted"
                />
                <div className="min-w-0">
                  <p className="font-medium">Neira</p>
                  <p className="wrap-anywhere text-ink-70">
                    {t("handoffEmailPreviewTo", {
                      address: t("handoffSampleEmailAddress"),
                    })}
                  </p>
                </div>
              </div>
            </div>
            <p className="px-3.5 py-3 text-sm leading-5 wrap-anywhere whitespace-pre-wrap">
              {content}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
