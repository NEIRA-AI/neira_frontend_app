import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agentRepliesQueryKey,
  retryInquiryClassification,
} from "../api/agent-live-api";

export function useRetryInquiryClassification(
  workspaceId: string,
  agentId: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (replyId: string) =>
      retryInquiryClassification(agentId, replyId),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: agentRepliesQueryKey(workspaceId, agentId),
      }),
  });
}
