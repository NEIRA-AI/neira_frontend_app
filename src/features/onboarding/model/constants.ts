import type {
  AgentSpecification,
  ClientAddressing,
  CommunicationTone,
  OnboardingSnapshot,
} from "../api/onboarding-api";

export const ONBOARDING_LIMITS = {
  siteUrl: 2048,
  agentName: 100,
  aboutCompany: 1000,
  goodsAndServices: 3000,
  benefits: 2000,
  questionsAndAnswers: 10000,
} as const;

export type AgentTask = Exclude<AgentSpecification, "estimator">;
export type CommunicationLanguage = "client_language" | "ru" | "en";
export type OnboardingStep =
  "welcome" | "basics" | "site" | "business" | "channels" | "done";

export const AGENT_TASKS: AgentTask[] = [
  "booking",
  "bid_collector",
  "consultant",
  "seller",
];
export const ADDRESSING_OPTIONS: ClientAddressing[] = ["formal", "informal"];
export const TONE_OPTIONS: CommunicationTone[] = ["friendly", "business"];
export const LANGUAGE_OPTIONS: CommunicationLanguage[] = [
  "client_language",
  "ru",
  "en",
];
export const NUMBERED_STEPS: OnboardingStep[] = [
  "basics",
  "site",
  "business",
  "channels",
];
export const ONBOARDING_CHANNELS = [
  "telegram_premium",
  "telegram_personal",
  "facebook_messenger",
  "instagram_official",
  "whatsapp_official",
  "max",
  "jivo_provider",
  "vk_community",
  "telegram_bot",
] as const;
export type OnboardingChannel = (typeof ONBOARDING_CHANNELS)[number];

export function stepForSnapshot(
  snapshot: OnboardingSnapshot | null,
): OnboardingStep {
  if (!snapshot) return "welcome";
  switch (snapshot.stage) {
    case "started":
      return "site";
    case "site_profile_completed":
      return "business";
    default:
      return "channels";
  }
}

export function siteHost(url: string | null | undefined): string {
  if (!url) return "";
  try {
    return new URL(url.includes("://") ? url : `https://${url}`).hostname;
  } catch {
    return "";
  }
}

export const STEP_ORDER: OnboardingStep[] = [
  "welcome",
  "basics",
  "site",
  "business",
  "channels",
  "done",
];
export type StepDirection = "forward" | "back";
