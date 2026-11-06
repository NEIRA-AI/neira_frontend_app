import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agentConnectionsQueryKey,
  agentRepliesQueryKey,
  disconnectAgentChannel,
} from "../api/agent-live-api";

export function useDisconnectAgentChannel(
  workspaceId: string,
  agentId: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (bindingId: string) =>
      disconnectAgentChannel(agentId, bindingId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: agentRepliesQueryKey(workspaceId, agentId),
      });
      return queryClient.invalidateQueries({
        queryKey: agentConnectionsQueryKey(workspaceId, agentId),
      });
    },
  });
}
