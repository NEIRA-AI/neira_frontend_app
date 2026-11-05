import { useMutation, useQueryClient } from "@tanstack/react-query";

import { agentVariablesQueryKey, deleteAgentVariable } from "../api/agents-api";

export function useDeleteAgentVariable(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAgentVariable(agentId, id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: agentVariablesQueryKey(workspaceId, agentId),
      }),
  });
}
