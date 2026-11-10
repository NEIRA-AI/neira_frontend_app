import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type AgentPublicationRead =
  components["schemas"]["AgentPublicationRead"];
export type AgentPublishRequest = components["schemas"]["AgentPublishRequest"];
export type AgentConnectionsRead =
  components["schemas"]["AgentConnectionsRead"];
export type AgentConnectionRead = components["schemas"]["AgentConnectionRead"];
export type AgentDeliveryRead = components["schemas"]["AgentDeliveryRead"];
export type AgentDeliveryDetail = components["schemas"]["AgentDeliveryDetail"];
export type AgentDeliveryPage = components["schemas"]["AgentDeliveryPage"];
export type InquiryClassificationRead =
  components["schemas"]["InquiryClassificationRead"];

export const publicationQueryKey = (workspaceId: string, agentId: string) =>
  ["private", "agents", workspaceId, agentId, "publication"] as const;
export const agentConnectionsQueryKey = (
  workspaceId: string,
  agentId: string,
) => ["private", "agents", workspaceId, agentId, "connections"] as const;
export const agentRepliesQueryKey = (workspaceId: string, agentId: string) =>
  ["private", "agents", workspaceId, agentId, "replies"] as const;

const base = (agentId: string) => `/agents/${encodeURIComponent(agentId)}`;

export async function getAgentPublication(
  agentId: string,
): Promise<AgentPublicationRead | null> {
  const { data } = await api.get<AgentPublicationRead | null>(
    `${base(agentId)}/publication`,
    { workspace: true },
  );
  return data;
}

export async function publishAgent(
  agentId: string,
  input: AgentPublishRequest,
): Promise<AgentPublicationRead> {
  const { data } = await api.post<AgentPublicationRead>(
    `${base(agentId)}/publication`,
    input,
    { workspace: true },
  );
  return data;
}

export async function getAgentConnections(
  agentId: string,
): Promise<AgentConnectionsRead> {
  const { data } = await api.get<AgentConnectionsRead>(
    `${base(agentId)}/connections`,
    { workspace: true },
  );
  return data;
}

export async function connectAgentChannel(
  agentId: string,
  channelId: string,
): Promise<void> {
  await api.post(
    `${base(agentId)}/connections`,
    { channel_id: channelId },
    { workspace: true },
  );
}

export async function disconnectAgentChannel(
  agentId: string,
  bindingId: string,
): Promise<void> {
  await api.delete(
    `${base(agentId)}/connections/${encodeURIComponent(bindingId)}`,
    { workspace: true },
  );
}

export async function listAgentReplies(
  agentId: string,
  cursor: string | null,
  needsAttention = false,
): Promise<AgentDeliveryPage> {
  const { data } = await api.get<AgentDeliveryPage>(
    `${base(agentId)}/replies`,
    {
      workspace: true,
      params: {
        limit: 20,
        needs_attention: needsAttention,
        ...(cursor ? { cursor } : {}),
      },
    },
  );
  return data;
}

export async function getAgentReply(
  agentId: string,
  replyId: string,
): Promise<AgentDeliveryDetail> {
  const { data } = await api.get<AgentDeliveryDetail>(
    `${base(agentId)}/replies/${encodeURIComponent(replyId)}`,
    { workspace: true },
  );
  return data;
}

export async function retryAgentReply(
  agentId: string,
  replyId: string,
  acknowledgeDuplicateRisk: boolean,
  useCurrentPublication = false,
): Promise<void> {
  await api.post(
    `${base(agentId)}/replies/${encodeURIComponent(replyId)}/retry`,
    {
      acknowledge_duplicate_risk: acknowledgeDuplicateRisk,
      use_current_publication: useCurrentPublication,
    },
    { workspace: true },
  );
}

export async function cancelAgentReply(
  agentId: string,
  replyId: string,
): Promise<void> {
  await api.post(
    `${base(agentId)}/replies/${encodeURIComponent(replyId)}/cancel`,
    undefined,
    { workspace: true },
  );
}

export async function retryInquiryClassification(
  agentId: string,
  replyId: string,
): Promise<void> {
  await api.post(
    `${base(agentId)}/replies/${encodeURIComponent(replyId)}/classification/retry`,
    undefined,
    { workspace: true },
  );
}
