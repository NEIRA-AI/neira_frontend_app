import { useMutation, useQueryClient } from "@tanstack/react-query";
import { agentRepliesQueryKey, retryAgentReply } from "../api/agent-live-api";

export function useRetryAgentReply(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      replyId: string;
      acknowledgeDuplicateRisk: boolean;
      useCurrentPublication?: boolean;
    }) =>
      retryAgentReply(
        agentId,
        input.replyId,
        input.acknowledgeDuplicateRisk,
        input.useCurrentPublication,
      ),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: agentRepliesQueryKey(workspaceId, agentId),
      }),
  });
}
