import { useQuery } from "@tanstack/react-query";

import { agentVariablesQueryKey, listAgentVariables } from "../api/agents-api";

export function useAgentVariables(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: agentVariablesQueryKey(workspaceId, agentId),
    queryFn: () => listAgentVariables(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}
