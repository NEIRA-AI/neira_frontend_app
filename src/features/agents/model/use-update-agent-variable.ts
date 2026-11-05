import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentVariablesQueryKey,
  updateAgentVariable,
  type AgentVariableUpdate,
} from "../api/agents-api";

export function useUpdateAgentVariable(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: AgentVariableUpdate & { id: string }) =>
      updateAgentVariable(agentId, id, input),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: agentVariablesQueryKey(workspaceId, agentId),
      }),
  });
}
