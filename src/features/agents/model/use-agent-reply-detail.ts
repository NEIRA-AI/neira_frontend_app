import { useQuery } from "@tanstack/react-query";
import { agentRepliesQueryKey, getAgentReply } from "../api/agent-live-api";

export function useAgentReplyDetail(
  workspaceId: string,
  agentId: string,
  replyId: string,
) {
  return useQuery({
    queryKey: [...agentRepliesQueryKey(workspaceId, agentId), replyId],
    queryFn: () => getAgentReply(agentId, replyId),
    enabled: Boolean(workspaceId && agentId && replyId),
    refetchInterval: (query) =>
      query.state.data &&
      !["pending", "running", "retry"].includes(
        query.state.data.classification_status ?? "",
      ) &&
      ["completed", "cancelled", "failed", "uncertain"].includes(
        query.state.data.status,
      )
        ? false
        : 3000,
  });
}
