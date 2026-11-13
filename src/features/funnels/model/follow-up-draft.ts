export const followUpChannels = [
  { id: "telegram_bot", label: "followUpTelegramBot" },
  { id: "telegram_premium", label: "followUpTelegramPremium" },
  { id: "telegram_personal", label: "followUpTelegramPersonal" },
  { id: "max_bot", label: "followUpMaxBot" },
  { id: "vk_community", label: "followUpVkCommunity" },
  { id: "meta_instagram", label: "followUpInstagram" },
] as const;

export type FollowUpChannel = (typeof followUpChannels)[number]["id"];

export const followUpDelayUnits = [
  { id: "seconds", label: "followUpSeconds", seconds: 1 },
  { id: "minutes", label: "followUpMinutes", seconds: 60 },
  { id: "hours", label: "followUpHours", seconds: 3_600 },
  { id: "days", label: "followUpDays", seconds: 86_400 },
] as const;

export type FollowUpStepDraft = {
  id: string;
  delay: string;
  unit: (typeof followUpDelayUnits)[number]["id"];
  mode: "prompt" | "text";
  prompt: string;
  text: string;
  fallback: string;
};

export type FollowUpConfigurationDraft = {
  id: string;
  enabled: boolean;
  channels: FollowUpChannel[];
  steps: FollowUpStepDraft[];
  useSendingWindow: boolean;
  timezone: string;
  windowStart: string;
  windowEnd: string;
};

export type FollowUpChannelOwner = { id: string; position: number };

export function createFollowUpStep(
  previous?: FollowUpStepDraft,
): FollowUpStepDraft {
  return {
    id: crypto.randomUUID(),
    delay: previous?.delay ?? "30",
    unit: previous?.unit ?? "minutes",
    mode: "prompt",
    prompt: "",
    text: "",
    fallback: "",
  };
}

export function createFollowUpConfiguration(
  channels: FollowUpChannel[],
  timezone: string,
): FollowUpConfigurationDraft {
  return {
    id: crypto.randomUUID(),
    enabled: true,
    channels,
    steps: [createFollowUpStep()],
    useSendingWindow: false,
    timezone,
    windowStart: "09:00",
    windowEnd: "21:00",
  };
}

export function getFollowUpChannelOwners(
  configurations: FollowUpConfigurationDraft[],
) {
  const owners = new Map<FollowUpChannel, FollowUpChannelOwner>();
  configurations.forEach((configuration, index) => {
    if (configuration.enabled) {
      for (const channel of configuration.channels) {
        owners.set(channel, { id: configuration.id, position: index + 1 });
      }
    }
  });
  return owners;
}

export function getFollowUpDelaySeconds(step: FollowUpStepDraft) {
  const unit = followUpDelayUnits.find(({ id }) => id === step.unit);
  if (!unit || !/^\d+$/.test(step.delay)) return null;
  const seconds = Number(step.delay) * unit.seconds;
  return Number.isSafeInteger(seconds) ? seconds : null;
}
