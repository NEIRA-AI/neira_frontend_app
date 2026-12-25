import instagramIcon from "@/shared/assets/channel-logos/instagram.png";
import telegramIcon from "@/shared/assets/channel-logos/telegram.png";
import vkIcon from "@/shared/assets/channel-logos/vk.svg";

import type { ChannelProvider, ChannelRead } from "../api/channels-api";
import whatsappIcon from "../assets/whatsapp.svg";

export const channelProviders = [
  { id: "telegram_bot", icon: telegramIcon, label: "telegramBot" },
  { id: "telegram_premium", icon: telegramIcon, label: "telegramPremium" },
  { id: "vk_community", icon: vkIcon, label: "vkCommunity" },
  { id: "whatsapp_wazzup", icon: whatsappIcon, label: "whatsappWazzup" },
  { id: "instagram_official", icon: instagramIcon, label: "instagramOfficial" },
] as const satisfies ReadonlyArray<{
  id: ChannelProvider;
  icon: string;
  label:
    | "telegramBot"
    | "telegramPremium"
    | "vkCommunity"
    | "whatsappWazzup"
    | "instagramOfficial";
}>;

export function providerDetails(provider: ChannelProvider) {
  return (
    channelProviders.find((item) => item.id === provider) ?? channelProviders[0]
  );
}

export function channelProfileField(
  profile: ChannelRead["profile"],
  field: "name" | "username" | "avatar_url" | "plain_id",
) {
  const value = profile[field];
  return typeof value === "string" && value.trim() ? value : null;
}

export function isWazzupChannelStopped(channel: ChannelRead) {
  return (
    channel.provider === "whatsapp_wazzup" &&
    (channel.last_error_code === "wazzup_channel_stopped" ||
      channel.last_error_code === "funnel_deleted")
  );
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
