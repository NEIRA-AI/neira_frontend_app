import { useMutation, useQueryClient } from "@tanstack/react-query";

import { agentQueryKey, agentsQueryKey, createAgent } from "../api/agents-api";

export function useCreateAgent(workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAgent,
    onSuccess: (agent) => {
      queryClient.setQueryData(agentQueryKey(workspaceId, agent.id), agent);
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
      });
    },
  });
}
