import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type ToolCatalogRead = components["schemas"]["ToolCatalogRead"];
export type ToolActionRead = components["schemas"]["ToolActionRead"];
export type ToolSelection = components["schemas"]["ToolSelection"];
export type LocalizedToolText = components["schemas"]["LocalizedToolText"];
export type GoogleCalendarConnection =
  components["schemas"]["GoogleCalendarConnectionRead"];
export type GoogleCalendarRead = components["schemas"]["GoogleCalendarRead"];
export type GoogleCalendarBinding =
  components["schemas"]["GoogleCalendarBinding"];

export const googleCalendarOAuthOutcomes = [
  "connected",
  "denied",
  "expired",
  "missing_permission",
  "failed",
  "provider_unavailable",
  "configuration_error",
] as const;

export type GoogleCalendarOAuthOutcome =
  (typeof googleCalendarOAuthOutcomes)[number];

export function googleCalendarOAuthOutcome(
  params: URLSearchParams,
  workspaceId: string | null | undefined,
) {
  const returnedWorkspace = params.get("workspace_id");
  return googleCalendarOAuthOutcomes.find(
    (outcome) =>
      outcome === params.get("google_calendar") &&
      (!returnedWorkspace || returnedWorkspace === workspaceId),
  );
}

const googleCalendarPath = "/tools/google-calendar";

export const toolCatalogQueryKey = (workspaceId: string) =>
  ["private", "tools", workspaceId] as const;

export const googleCalendarQueryKey = (workspaceId: string) =>
  [...toolCatalogQueryKey(workspaceId), "google-calendar"] as const;

export async function getToolCatalog(): Promise<ToolCatalogRead[]> {
  const { data } = await api.get<ToolCatalogRead[]>("/tools", {
    workspace: true,
  });
  return data;
}

export async function getGoogleCalendarConnection(signal: AbortSignal) {
  const { data } = await api.get<GoogleCalendarConnection>(googleCalendarPath, {
    workspace: true,
    signal,
    timeout: 22_000,
  });
  return data;
}

export async function startGoogleCalendarOAuth(agentId?: string) {
  const { data } = await api.post<
    components["schemas"]["GoogleCalendarAuthorizationRead"]
  >(
    `${googleCalendarPath}/oauth/start`,
    agentId ? { agent_id: agentId } : undefined,
    {
      workspace: true,
    },
  );
  return data;
}

export async function disconnectGoogleCalendar() {
  await api.delete(googleCalendarPath, { workspace: true });
}
