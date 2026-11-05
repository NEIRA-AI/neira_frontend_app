import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentQueryKey,
  agentsQueryKey,
  updateAgentModelConfiguration,
  type ModelConfigurationUpdate,
} from "../api/agents-api";

export function useUpdateAgentModelConfiguration(
  workspaceId: string,
  agentId: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ModelConfigurationUpdate) =>
      updateAgentModelConfiguration(agentId, input),
    onSuccess: (agent) => {
      queryClient.setQueryData(agentQueryKey(workspaceId, agentId), agent);
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
        exact: true,
      });
    },
  });
}
