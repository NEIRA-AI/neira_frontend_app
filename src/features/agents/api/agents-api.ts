import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type AgentRead = components["schemas"]["AgentRead"];
export type AgentCreate = components["schemas"]["AgentCreate"];
export type AgentFlagsUpdate = components["schemas"]["AgentFlagsUpdate"];

export const agentsQueryKey = (workspaceId: string) =>
  ["private", "agents", workspaceId] as const;

export const agentQueryKey = (workspaceId: string, agentId: string) =>
  ["private", "agents", workspaceId, agentId] as const;

export async function listAgents(): Promise<AgentRead[]> {
  const { data } = await api.get<AgentRead[]>("/agents", { workspace: true });
  return data;
}

export async function getAgent(agentId: string): Promise<AgentRead> {
  const { data } = await api.get<AgentRead>(
    `/agents/${encodeURIComponent(agentId)}`,
    { workspace: true },
  );
  return data;
}

export async function createAgent(input: AgentCreate): Promise<AgentRead> {
  const { data } = await api.post<AgentRead>("/agents", input, {
    workspace: true,
  });
  return data;
}

export async function updateAgentFlags({
  id,
  ...changes
}: AgentFlagsUpdate & { id: string }): Promise<AgentRead> {
  const { data } = await api.patch<AgentRead>(
    `/agents/${encodeURIComponent(id)}`,
    changes,
    { workspace: true },
  );
  return data;
}

export async function deleteAgent(id: string): Promise<void> {
  await api.delete(`/agents/${encodeURIComponent(id)}`, { workspace: true });
}
