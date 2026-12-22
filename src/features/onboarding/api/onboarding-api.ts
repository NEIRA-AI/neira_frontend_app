import { isAxiosError } from "axios";

import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

type Schemas = components["schemas"];
export type OnboardingSnapshot = Schemas["OnboardingSnapshot"];
export type OnboardingCurrent = Schemas["OnboardingCurrentRead"];
export type OnboardingCompletion = Schemas["OnboardingCompletionRead"];
export type OnboardingStartInput = Schemas["OnboardingStartRequest"];
export type OnboardingBusinessInput = Schemas["OnboardingBusinessRequest"];
export type OnboardingCompleteInput = Schemas["OnboardingCompleteRequest"];
export type AgentSpecification = Schemas["AgentSpecification"];
export type ClientAddressing = Schemas["ClientAddressing"];
export type CommunicationTone = Schemas["CommunicationTone"];

// Website analysis and prompt generation run synchronously on the server.
const SITE_TIMEOUT_MS = 120_000;
const COMPLETE_TIMEOUT_MS = 330_000;

function scoped(workspaceId: string, timeout?: number) {
  return { workspace: true, workspaceScopeId: workspaceId, timeout };
}

export async function getCurrentOnboarding(
  workspaceId: string,
  signal?: AbortSignal,
) {
  const { data } = await api.get<OnboardingCurrent>("/onboarding/current", {
    ...scoped(workspaceId),
    signal,
  });
  return data;
}

export async function startOnboarding(
  workspaceId: string,
  input: OnboardingStartInput,
) {
  const { data } = await api.post<OnboardingSnapshot>(
    "/onboarding",
    input,
    scoped(workspaceId, SITE_TIMEOUT_MS),
  );
  return data;
}

export async function updateOnboardingSource(
  workspaceId: string,
  onboardingId: string,
  siteUrl: string | null,
) {
  const { data } = await api.patch<OnboardingSnapshot>(
    `/onboarding/${onboardingId}/source`,
    { site_url: siteUrl },
    scoped(workspaceId, SITE_TIMEOUT_MS),
  );
  return data;
}

export async function saveOnboardingBusiness(
  workspaceId: string,
  onboardingId: string,
  input: OnboardingBusinessInput,
) {
  const { data } = await api.patch<OnboardingSnapshot>(
    `/onboarding/${onboardingId}/business`,
    input,
    scoped(workspaceId),
  );
  return data;
}

export async function completeOnboarding(
  workspaceId: string,
  onboardingId: string,
  input: OnboardingCompleteInput,
) {
  const { data } = await api.post<OnboardingCompletion>(
    `/onboarding/${onboardingId}/complete`,
    input,
    scoped(workspaceId, COMPLETE_TIMEOUT_MS),
  );
  return data;
}

export async function cancelOnboarding(workspaceId: string) {
  const { data } = await api.post<OnboardingCurrent>(
    "/onboarding/cancel",
    null,
    scoped(workspaceId),
  );
  return data;
}

export type OnboardingErrorKey =
  "busy" | "invalidSite" | "generator" | "stale" | "timeout" | "generic";

export function onboardingErrorKey(error: unknown): OnboardingErrorKey {
  if (!isAxiosError(error)) return "generic";
  if (error.code === "ECONNABORTED") return "timeout";
  const code = (error.response?.data as { detail?: { code?: string } })?.detail
    ?.code;
  switch (code) {
    case "ONBOARDING_BUSY":
      return "busy";
    case "INVALID_SITE_URL":
      return "invalidSite";
    case "GENERATOR_UNAVAILABLE":
    case "GENERATION_FAILED":
      return "generator";
    case "ONBOARDING_STALE_GENERATION":
      return "stale";
    default:
      return "generic";
  }
}
