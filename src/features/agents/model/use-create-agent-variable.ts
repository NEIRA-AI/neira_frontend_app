import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentVariablesQueryKey,
  createAgentVariable,
  type AgentVariableCreate,
} from "../api/agents-api";

export function useCreateAgentVariable(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AgentVariableCreate) =>
      createAgentVariable(agentId, input),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: agentVariablesQueryKey(workspaceId, agentId),
      }),
  });
}
