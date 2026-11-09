import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type AgentReplySettingsRead =
  components["schemas"]["AgentReplySettingsRead"];
export type AgentReplySettingsUpdate =
  components["schemas"]["AgentReplySettingsUpdate"];

export const agentReplySettingsQueryKey = (
  workspaceId: string,
  agentId: string,
) => ["private", "agents", workspaceId, agentId, "reply-settings"] as const;

export async function getAgentReplySettings(
  agentId: string,
): Promise<AgentReplySettingsRead> {
  const { data } = await api.get<AgentReplySettingsRead>(
    `/agents/${encodeURIComponent(agentId)}/reply-settings`,
    { workspace: true },
  );
  return data;
}

export async function updateAgentReplySettings(
  agentId: string,
  input: AgentReplySettingsUpdate,
): Promise<AgentReplySettingsRead> {
  const { data } = await api.put<AgentReplySettingsRead>(
    `/agents/${encodeURIComponent(agentId)}/reply-settings`,
    input,
    { workspace: true },
  );
  return data;
}
