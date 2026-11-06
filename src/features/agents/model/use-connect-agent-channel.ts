import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agentConnectionsQueryKey,
  connectAgentChannel,
} from "../api/agent-live-api";

export function useConnectAgentChannel(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (channelId: string) => connectAgentChannel(agentId, channelId),
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: agentConnectionsQueryKey(workspaceId, agentId),
      }),
  });
}
