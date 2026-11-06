import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agentConnectionsQueryKey,
  publicationQueryKey,
  publishAgent,
  type AgentPublishRequest,
} from "../api/agent-live-api";
import { agentsQueryKey } from "../api/agents-api";

export function usePublishAgent(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AgentPublishRequest) => publishAgent(agentId, input),
    onSuccess: (data) => {
      queryClient.setQueryData(publicationQueryKey(workspaceId, agentId), data);
      void queryClient.invalidateQueries({
        queryKey: agentConnectionsQueryKey(workspaceId, agentId),
      });
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
      });
    },
  });
}
