import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type AgentRead = components["schemas"]["AgentRead"];
export type AgentCreate = components["schemas"]["AgentCreate"];
export type AgentFlagsUpdate = components["schemas"]["AgentFlagsUpdate"];
export type AgentDetailsUpdate = components["schemas"]["AgentDetailsUpdate"];
export type ModelParameters = components["schemas"]["ModelParameters"];
export type ModelConfigurationUpdate =
  components["schemas"]["ModelConfigurationUpdate"];
export type AgentVariableRead = components["schemas"]["AgentVariableRead"];
export type AgentVariableCreate = components["schemas"]["AgentVariableCreate"];
export type AgentVariableUpdate = components["schemas"]["AgentVariableUpdate"];

export type PromptVersionSummary =
  components["schemas"]["PromptVersionSummary"];
export type PromptVersionRead = components["schemas"]["PromptVersionRead"];
export type PromptVersionCreate = components["schemas"]["PromptVersionCreate"];
export type PromptVersionUpdate = components["schemas"]["PromptVersionUpdate"];

export const agentsQueryKey = (workspaceId: string) =>
  ["private", "agents", workspaceId] as const;

export const agentQueryKey = (workspaceId: string, agentId: string) =>
  ["private", "agents", workspaceId, agentId] as const;

export const promptVersionsQueryKey = (workspaceId: string, agentId: string) =>
  [...agentQueryKey(workspaceId, agentId), "prompt-versions"] as const;

export const agentVariablesQueryKey = (workspaceId: string, agentId: string) =>
  [...agentQueryKey(workspaceId, agentId), "variables"] as const;

export const promptVersionQueryKey = (
  workspaceId: string,
  agentId: string,
  versionId: string,
) => [...promptVersionsQueryKey(workspaceId, agentId), versionId] as const;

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

export async function updateAgentDetails(
  agentId: string,
  input: AgentDetailsUpdate,
): Promise<AgentRead> {
  const { data } = await api.put<AgentRead>(
    `/agents/${encodeURIComponent(agentId)}/details`,
    input,
    { workspace: true },
  );
  return data;
}

export async function updateAgentModelConfiguration(
  agentId: string,
  input: ModelConfigurationUpdate,
): Promise<AgentRead> {
  const { data } = await api.put<AgentRead>(
    `/agents/${encodeURIComponent(agentId)}/model-configuration`,
    input,
    { workspace: true },
  );
  return data;
}

export async function listAgentVariables(
  agentId: string,
): Promise<AgentVariableRead[]> {
  const { data } = await api.get<AgentVariableRead[]>(
    `/agents/${encodeURIComponent(agentId)}/variables`,
    { workspace: true },
  );
  return data;
}

export async function createAgentVariable(
  agentId: string,
  input: AgentVariableCreate,
): Promise<AgentVariableRead> {
  const { data } = await api.post<AgentVariableRead>(
    `/agents/${encodeURIComponent(agentId)}/variables`,
    input,
    { workspace: true },
  );
  return data;
}

export async function updateAgentVariable(
  agentId: string,
  variableId: string,
  input: AgentVariableUpdate,
): Promise<AgentVariableRead> {
  const { data } = await api.put<AgentVariableRead>(
    `/agents/${encodeURIComponent(agentId)}/variables/${encodeURIComponent(variableId)}`,
    input,
    { workspace: true },
  );
  return data;
}

export async function deleteAgentVariable(
  agentId: string,
  variableId: string,
): Promise<void> {
  await api.delete(
    `/agents/${encodeURIComponent(agentId)}/variables/${encodeURIComponent(variableId)}`,
    { workspace: true },
  );
}

export async function listPromptVersions(
  agentId: string,
): Promise<PromptVersionSummary[]> {
  const { data } = await api.get<PromptVersionSummary[]>(
    `/agents/${encodeURIComponent(agentId)}/prompt-versions`,
    { workspace: true },
  );
  return data;
}

export async function getPromptVersion(
  agentId: string,
  versionId: string,
): Promise<PromptVersionRead> {
  const { data } = await api.get<PromptVersionRead>(
    `/agents/${encodeURIComponent(agentId)}/prompt-versions/${encodeURIComponent(versionId)}`,
    { workspace: true },
  );
  return data;
}

export async function createPromptVersion(
  agentId: string,
  content: PromptVersionCreate["content"],
): Promise<PromptVersionRead> {
  const { data } = await api.post<PromptVersionRead>(
    `/agents/${encodeURIComponent(agentId)}/prompt-versions`,
    { content },
    { workspace: true },
  );
  return data;
}

export async function updatePromptVersion(
  agentId: string,
  versionId: string,
  content: PromptVersionUpdate["content"],
  expectedRevision: PromptVersionUpdate["expected_revision"],
): Promise<PromptVersionRead> {
  const { data } = await api.put<PromptVersionRead>(
    `/agents/${encodeURIComponent(agentId)}/prompt-versions/${encodeURIComponent(versionId)}`,
    { content, expected_revision: expectedRevision },
    { workspace: true },
  );
  return data;
}
