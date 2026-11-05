import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

import { agentQueryKey } from "./agents-api";

export type AgentToolsRead = components["schemas"]["AgentToolsRead"];
export type AgentToolsUpdate = components["schemas"]["AgentToolsUpdate"];

export const agentToolsQueryKey = (workspaceId: string, agentId: string) =>
  [...agentQueryKey(workspaceId, agentId), "tools"] as const;

export async function getAgentTools(agentId: string): Promise<AgentToolsRead> {
  const { data } = await api.get<AgentToolsRead>(
    `/agents/${encodeURIComponent(agentId)}/tools`,
    { workspace: true },
  );
  return data;
}

export async function updateAgentTools(
  agentId: string,
  input: AgentToolsUpdate,
): Promise<AgentToolsRead> {
  const { data } = await api.put<AgentToolsRead>(
    `/agents/${encodeURIComponent(agentId)}/tools`,
    input,
    { workspace: true },
  );
  return data;
}
