import hhIcon from "@/shared/assets/channel-logos/hh.svg";
import telegramIcon from "@/shared/assets/channel-logos/telegram.png";
import vkIcon from "@/shared/assets/channel-logos/vk.svg";

import type { ChannelProvider, ChannelRead } from "../api/channels-api";

export const channelProviders = [
  { id: "telegram_bot", icon: telegramIcon, label: "telegramBot" },
  { id: "telegram_premium", icon: telegramIcon, label: "telegramPremium" },
  { id: "vk_community", icon: vkIcon, label: "vkCommunity" },
  { id: "hh", icon: hhIcon, label: "headHunter" },
] as const satisfies ReadonlyArray<{
  id: ChannelProvider;
  icon: string;
  label: "telegramBot" | "telegramPremium" | "vkCommunity" | "headHunter";
}>;

export const tokenProviderFields = {
  telegram_bot: {
    label: "telegramToken",
    placeholder: "telegramTokenPlaceholder",
    guide: "guideTitleTelegram",
    steps: ["guideTelegram1", "guideTelegram2", "guideTelegram3"],
  },
  vk_community: {
    label: "vkToken",
    placeholder: "vkTokenPlaceholder",
    guide: "guideTitleVk",
    steps: ["guideVk1", "guideVk2", "guideVk3"],
  },
  hh: {
    label: "hhToken",
    placeholder: "hhTokenPlaceholder",
    guide: "guideTitleHh",
    steps: ["guideHh1", "guideHh2", "guideHh3"],
  },
} as const;

export function funnelHint(provider: ChannelProvider) {
  switch (provider) {
    case "telegram_premium":
      return "premiumFunnelOptional";
    case "hh":
      return "hhFunnelOptional";
    default:
      return "funnelOptional";
  }
}

export function providerDetails(provider: ChannelProvider) {
  return (
    channelProviders.find((item) => item.id === provider) ?? channelProviders[0]
  );
}

export function channelProfileField(
  profile: ChannelRead["profile"],
  field: "name" | "username" | "avatar_url" | "employer_id",
) {
  const value = profile[field];
  return typeof value === "string" && value.trim() ? value : null;
}

export function formatCheckTime(value: string | null, language: string) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat(language, {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
}
