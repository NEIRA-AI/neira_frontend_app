import { useMutation, useQueryClient } from "@tanstack/react-query";
import { agentRepliesQueryKey, cancelAgentReply } from "../api/agent-live-api";

export function useCancelAgentReply(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (replyId: string) => cancelAgentReply(agentId, replyId),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: agentRepliesQueryKey(workspaceId, agentId),
      }),
  });
}
