import { CheckCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import {
  ONBOARDING_CHANNELS,
  type OnboardingChannel,
} from "../../model/constants";
import { CHANNEL_ICONS } from "../channel-icons";
import { NoticeBox } from "../form-parts";
import { Button, NeiraLogo } from "../kit";
import { ShimmerHints } from "../shimmer-hints";
import { SplitLayout } from "../split-layout";

export function ChannelsStep({
  defaultChannels,
  isSubmitting,
  error,
  onBack,
  onSubmit,
}: {
  defaultChannels: OnboardingChannel[];
  isSubmitting: boolean;
  error?: string | null;
  onBack: () => void;
  onSubmit: (channels: OnboardingChannel[]) => void;
}) {
  const { t } = useTranslation("onboarding");
  const [selected, setSelected] = useState(
    defaultChannels.filter((channel) => ONBOARDING_CHANNELS.includes(channel)),
  );

  const toggle = (channel: OnboardingChannel) =>
    setSelected((current) =>
      current.includes(channel)
        ? current.filter((item) => item !== channel)
        : [...current, channel],
    );

  return (
    <SplitLayout
      aside={
        <div className="flex w-full flex-col items-center">
          <div
            className={cn(
              "flex min-h-12 flex-wrap justify-center gap-1.5 rounded-xl p-1.5",
              selected.length
                ? "bg-white/10 backdrop-blur-md"
                : "border border-dashed border-white/30 px-4",
            )}
          >
            {selected.length ? (
              selected.map((channel) => (
                <span
                  className="ob-animate-scale-in flex size-9 items-center justify-center rounded-lg bg-white/10"
                  key={channel}
                >
                  <img alt="" className="size-6" src={CHANNEL_ICONS[channel]} />
                </span>
              ))
            ) : (
              <span className="self-center text-xs text-white/60">
                {t("channels.emptyPreview")}
              </span>
            )}
          </div>
          <div className="h-14 border-l-2 border-dashed border-white/40" />
          <div className="flex items-center gap-2.5 rounded-full bg-[#1E1A2B]/90 py-2 pr-4 pl-2 text-sm font-medium text-white shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
            <span className="flex size-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#A670F8,#7C3AED)]">
              <NeiraLogo className="text-white" variant="char" width={14} />
            </span>
            {t("channels.agent")}
          </div>
          {isSubmitting && (
            <ShimmerHints
              className="mt-10"
              hints={
                t("processing.complete.hints", {
                  returnObjects: true,
                }) as string[]
              }
            />
          )}
        </div>
      }
      description={t("channels.description")}
      footer={
        <div className="flex gap-3">
          <Button
            disabled={isSubmitting}
            onClick={onBack}
            tone="muted"
            type="button"
          >
            {t("back")}
          </Button>
          <Button className="flex-1" loading={isSubmitting} type="submit">
            {error ? t("retry") : t("channels.submit")}
          </Button>
        </div>
      }
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(selected);
      }}
      step="channels"
      title={t("channels.title")}
    >
      <fieldset
        aria-label={t("channels.title")}
        className="grid grid-cols-2 gap-2"
        disabled={isSubmitting}
      >
        {ONBOARDING_CHANNELS.map((channel) => {
          const isSelected = selected.includes(channel);
          return (
            <button
              aria-pressed={isSelected}
              className={cn(
                "relative flex h-[58px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 text-center text-xs transition-colors",
                isSelected
                  ? "border-[#A670F8] bg-[#A670F8]/12"
                  : "border-transparent bg-ob-field hover:bg-ob-field-hover",
              )}
              key={channel}
              onClick={() => toggle(channel)}
              type="button"
            >
              <img alt="" className="size-6" src={CHANNEL_ICONS[channel]} />
              {t(`channelNames.${channel}`)}
              {isSelected && (
                <CheckCircle
                  className="absolute top-1.5 right-1.5 size-4 text-[#A670F8]"
                  weight="fill"
                />
              )}
            </button>
          );
        })}
      </fieldset>
      {error && <NoticeBox tone="error">{error}</NoticeBox>}
    </SplitLayout>
  );
}
