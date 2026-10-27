import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentQueryKey,
  agentsQueryKey,
  updateAgentFlags,
  type AgentRead,
} from "../api/agents-api";

export function useUpdateAgentFlags(workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAgentFlags,
    onSuccess: (agent) => {
      queryClient.setQueryData(agentQueryKey(workspaceId, agent.id), agent);
      queryClient.setQueryData<AgentRead[]>(
        agentsQueryKey(workspaceId),
        (current) =>
          current?.map((item) => (item.id === agent.id ? agent : item)),
      );
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
      });
    },
  });
}
