import { Check, LockKeyhole, Plus, Trash2 } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { TimezoneSelect } from "@/features/workspaces";
import instagramIcon from "@/shared/assets/channel-logos/instagram.png";
import maxIcon from "@/shared/assets/channel-logos/max.png";
import telegramIcon from "@/shared/assets/channel-logos/telegram.png";
import vkIcon from "@/shared/assets/channel-logos/vk.svg";
import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Switch } from "@/shared/ui/switch";

import {
  createFollowUpStep,
  followUpChannels,
  followUpDelayUnits,
  getFollowUpDelaySeconds,
  type FollowUpChannel,
  type FollowUpChannelOwner,
  type FollowUpConfigurationDraft,
} from "../../model/follow-up-draft";
import { FollowUpStep } from "./follow-up-step";

const channelIcons: Record<FollowUpChannel, string> = {
  telegram_bot: telegramIcon,
  telegram_premium: telegramIcon,
  telegram_personal: telegramIcon,
  max_bot: maxIcon,
  vk_community: vkIcon,
  meta_instagram: instagramIcon,
};

const instagramWindowSeconds = 24 * 60 * 60;

export function FollowUpConfiguration({
  configuration,
  position,
  owners,
  onChange,
  onRemove,
}: {
  configuration: FollowUpConfigurationDraft;
  position: number;
  owners: ReadonlyMap<FollowUpChannel, FollowUpChannelOwner>;
  onChange: (configuration: FollowUpConfigurationDraft) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const {
    enabled,
    channels,
    steps,
    useSendingWindow,
    timezone,
    windowStart,
    windowEnd,
  } = configuration;
  const title = t("followUpConfiguration", { position });
  const delays = steps.map(getFollowUpDelaySeconds);
  const totalDelay = delays.every((delay) => delay !== null)
    ? delays.reduce((total, delay) => total + delay, 0)
    : null;
  const conflicts = channels.some((channel) => {
    const owner = owners.get(channel);
    return owner && owner.id !== configuration.id;
  });

  function patch(fields: Partial<Omit<FollowUpConfigurationDraft, "id">>) {
    onChange({ ...configuration, ...fields });
  }

  function formatDuration(seconds: number) {
    if (seconds === 0) return t("followUpImmediately");
    let remaining = seconds;
    const parts: string[] = [];
    for (const unit of followUpDelayUnits.toReversed()) {
      const amount = Math.floor(remaining / unit.seconds);
      if (amount === 0) continue;
      parts.push(`${amount} ${t(unit.label)}`);
      remaining %= unit.seconds;
    }
    return parts.join(" ");
  }

  return (
    <article
      aria-labelledby={`${id}-title`}
      className="min-w-0 rounded-2xl border border-line bg-subtle/20"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold" id={`${id}-title`}>
            {title}
          </h3>
          <Badge tone="brandSoft">{t("followUpNewConfiguration")}</Badge>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs text-ink-70 sm:text-sm">
            {t(enabled ? "followUpEnabled" : "followUpPaused")}
          </span>
          <Switch
            checked={enabled}
            disabled={!enabled && conflicts}
            label={t("followUpActivateConfiguration", { position })}
            onCheckedChange={(enabled) => patch({ enabled })}
          />
          <Button
            aria-label={t("followUpRemoveConfiguration", { position })}
            className="size-9 min-h-9 p-0 text-muted-strong hover:bg-danger-soft hover:text-danger"
            onClick={onRemove}
            size="sm"
            variant="ghost"
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </header>

      <div className="space-y-5 p-3 sm:space-y-6 sm:p-4">
        <fieldset className="min-w-0 space-y-2.5">
          <legend className="text-sm font-semibold">
            {t("followUpChannels")}
          </legend>
          <div className="flex flex-wrap gap-2">
            {followUpChannels.map(({ id: channel, label }) => {
              const owner = owners.get(channel);
              const otherPosition =
                owner?.id === configuration.id ? undefined : owner?.position;
              const selected = channels.includes(channel);
              const unavailable = otherPosition !== undefined && !selected;
              const occupied =
                otherPosition === undefined
                  ? undefined
                  : t("followUpChannelInUse", { position: otherPosition });
              return (
                <button
                  aria-pressed={selected}
                  className={cn(
                    "inline-flex min-h-9 max-w-full cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    selected
                      ? "border-brand-20 bg-brand-soft text-brand-strong hover:border-brand"
                      : "border-line bg-surface text-ink hover:bg-subtle",
                    unavailable &&
                      "cursor-not-allowed border-dashed text-ink-70 hover:bg-surface",
                  )}
                  disabled={unavailable}
                  key={channel}
                  onClick={() =>
                    patch({
                      channels: selected
                        ? channels.filter((item) => item !== channel)
                        : [...channels, channel],
                    })
                  }
                  title={occupied}
                  type="button"
                >
                  <img
                    alt=""
                    className="size-4 shrink-0 object-contain"
                    height={16}
                    src={channelIcons[channel]}
                    width={16}
                  />
                  <span>{t(label)}</span>
                  {occupied ? (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-normal text-ink-70">
                      <LockKeyhole aria-hidden="true" className="size-3" />
                      <span aria-hidden="true">#{otherPosition}</span>
                      <span className="sr-only">{occupied}</span>
                    </span>
                  ) : selected ? (
                    <Check aria-hidden="true" className="size-3.5 shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </div>
          {conflicts && (
            <p className="text-xs leading-5 text-warning-ink" role="status">
              {t("followUpActivationConflict")}
            </p>
          )}
          {!channels.length && (
            <p className="text-xs leading-5 text-ink-70">
              {t("followUpChannelRequired")}
            </p>
          )}
        </fieldset>

        <section className="space-y-3" aria-labelledby={`${id}-sequence`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h4 className="text-sm font-semibold" id={`${id}-sequence`}>
              {t("followUpSequence")}
            </h4>
            {steps.length > 1 && totalDelay !== null && (
              <span className="text-xs text-ink-70 tabular-nums">
                {t("followUpTotalDelay", {
                  duration: formatDuration(totalDelay),
                })}
              </span>
            )}
          </div>
          <ol className="space-y-3">
            {steps.map((step, index) => (
              <FollowUpStep
                key={step.id}
                last={index === steps.length - 1}
                onChange={(fields) =>
                  patch({
                    steps: steps.map((item) =>
                      item.id === step.id ? { ...item, ...fields } : item,
                    ),
                  })
                }
                onRemove={
                  steps.length > 1
                    ? () =>
                        patch({
                          steps: steps.filter((item) => item.id !== step.id),
                        })
                    : undefined
                }
                position={index + 1}
                step={step}
              />
            ))}
          </ol>
          <Button
            className="ml-[2.375rem] w-[calc(100%-2.375rem)] border-dashed border-brand-20 text-brand-strong hover:bg-brand-soft @min-[500px]/stage:ml-10 @min-[500px]/stage:w-[calc(100%-2.5rem)]"
            onClick={() =>
              patch({ steps: [...steps, createFollowUpStep(steps.at(-1))] })
            }
            variant="outline"
          >
            <Plus aria-hidden="true" className="size-4 shrink-0" />
            {t("followUpAddStep")}
          </Button>
          {channels.includes("meta_instagram") &&
            totalDelay !== null &&
            totalDelay >= instagramWindowSeconds && (
              <p
                className="rounded-xl bg-warning-soft px-3 py-2.5 text-sm leading-5 text-warning-ink"
                role="status"
              >
                {t("followUpInstagramWindow")}
              </p>
            )}
        </section>

        <section
          className="rounded-xl border border-line bg-surface p-3 sm:p-4"
          aria-labelledby={`${id}-window`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="text-sm font-semibold" id={`${id}-window`}>
                {t("followUpWorkingHours")}
              </h4>
              <p className="mt-1 text-xs leading-5 text-ink-70">
                {t("followUpWorkingHoursHelp")}
              </p>
            </div>
            <Switch
              checked={useSendingWindow}
              label={t("followUpWorkingHours")}
              onCheckedChange={(useSendingWindow) =>
                patch({ useSendingWindow })
              }
            />
          </div>
          {useSendingWindow && (
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <label className="grid min-w-0 gap-1.5 text-sm">
                <span>{t("followUpWindowStart")}</span>
                <Input
                  className="min-h-10 w-auto px-2.5 tabular-nums"
                  onChange={(event) =>
                    patch({ windowStart: event.target.value })
                  }
                  type="time"
                  value={windowStart}
                />
              </label>
              <label className="grid min-w-0 gap-1.5 text-sm">
                <span>{t("followUpWindowEnd")}</span>
                <Input
                  className="min-h-10 w-auto px-2.5 tabular-nums"
                  onChange={(event) => patch({ windowEnd: event.target.value })}
                  type="time"
                  value={windowEnd}
                />
              </label>
              <div className="grid min-w-0 basis-full gap-1.5 text-sm @min-[500px]/stage:flex-1">
                <span>{t("followUpTimezone")}</span>
                <TimezoneSelect
                  ariaLabel={t("followUpTimezone")}
                  className="min-h-10"
                  onValueChange={(timezone) => patch({ timezone })}
                  timezone={timezone}
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
