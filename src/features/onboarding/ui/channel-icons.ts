import facebookIcon from "../assets/channels/facebook.svg";
import instagramIcon from "../assets/channels/instagram.svg";
import jivoIcon from "../assets/channels/jivo.svg";
import maxIcon from "../assets/channels/max.svg";
import telegramIcon from "../assets/channels/telegram.svg";
import vkIcon from "../assets/channels/vk.svg";
import whatsappIcon from "../assets/channels/whatsapp.svg";
import type { OnboardingChannel } from "../model/constants";

export const CHANNEL_ICONS: Record<OnboardingChannel, string> = {
  telegram_premium: telegramIcon,
  telegram_personal: telegramIcon,
  facebook_messenger: facebookIcon,
  instagram_official: instagramIcon,
  whatsapp_official: whatsappIcon,
  max: maxIcon,
  jivo_provider: jivoIcon,
  vk_community: vkIcon,
  telegram_bot: telegramIcon,
};
