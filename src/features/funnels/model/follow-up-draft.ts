import type {
  FollowUpChannelPolicy,
  FollowUpConfiguration,
} from "../api/funnels-api";

export type FollowUpChannel = FollowUpChannelPolicy["provider"];

export const followUpChannelLabels = {
  telegram_bot: "followUpTelegramBot",
  vk_community: "followUpVkCommunity",
  whatsapp_wazzup: "followUpWhatsappWazzup",
  telegram_premium: "followUpTelegramPremium",
  instagram_official: "followUpInstagramOfficial",
  hh: "followUpHeadHunter",
} as const satisfies Record<FollowUpChannel, string>;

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
  oncePerStatus: boolean;
  continueAfterOperatorReply: boolean;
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
    oncePerStatus: false,
    continueAfterOperatorReply: false,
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

export function getFollowUpTotalDelay(steps: FollowUpStepDraft[]) {
  const delays = steps.map(getFollowUpDelaySeconds);
  return delays.every((delay) => delay !== null)
    ? delays.reduce((total, delay) => total + delay, 0)
    : null;
}

export function hasEmptyFollowUpStep(steps: FollowUpStepDraft[]) {
  return steps.some((step) => !step[step.mode].trim());
}

export function toFollowUpDraft(
  configuration: FollowUpConfiguration,
): FollowUpConfigurationDraft {
  return {
    id: configuration.id,
    enabled: configuration.enabled,
    channels: configuration.channels,
    steps: configuration.steps.map((step, index) => ({
      ...step,
      id: `${configuration.id}-${index}`,
      delay: String(step.delay),
    })),
    oncePerStatus: configuration.once_per_status ?? false,
    continueAfterOperatorReply:
      configuration.continue_after_operator_reply ?? false,
    useSendingWindow: configuration.sending_window.enabled,
    timezone: configuration.sending_window.timezone,
    windowStart: configuration.sending_window.start,
    windowEnd: configuration.sending_window.end,
  };
}

export function toFollowUpConfiguration(
  draft: FollowUpConfigurationDraft,
): FollowUpConfiguration {
  return {
    id: draft.id,
    enabled: draft.enabled,
    channels: draft.channels,
    steps: draft.steps.map(({ delay, unit, mode, prompt, text, fallback }) => ({
      delay: Number(delay),
      unit,
      mode,
      prompt,
      text,
      fallback,
    })),
    once_per_status: draft.oncePerStatus,
    continue_after_operator_reply: draft.continueAfterOperatorReply,
    sending_window: {
      enabled: draft.useSendingWindow,
      timezone: draft.timezone,
      start: draft.windowStart || "09:00",
      end: draft.windowEnd || "21:00",
    },
  };
}
