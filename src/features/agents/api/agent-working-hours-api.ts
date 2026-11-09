import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type AgentWorkingHoursRead =
  components["schemas"]["AgentWorkingHoursRead"];
export type AgentWorkingHoursUpdate =
  components["schemas"]["AgentWorkingHoursUpdate"];

export const agentWorkingHoursQueryKey = (
  workspaceId: string,
  agentId: string,
) => ["private", "agents", workspaceId, agentId, "working-hours"] as const;

export async function getAgentWorkingHours(
  agentId: string,
): Promise<AgentWorkingHoursRead> {
  const { data } = await api.get<AgentWorkingHoursRead>(
    `/agents/${encodeURIComponent(agentId)}/working-hours`,
    { workspace: true },
  );
  return data;
}

export async function updateAgentWorkingHours(
  agentId: string,
  input: AgentWorkingHoursUpdate,
): Promise<AgentWorkingHoursRead> {
  const { data } = await api.put<AgentWorkingHoursRead>(
    `/agents/${encodeURIComponent(agentId)}/working-hours`,
    input,
    { workspace: true },
  );
  return data;
}
