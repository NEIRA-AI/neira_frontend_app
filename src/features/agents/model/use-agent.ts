import { useQuery } from "@tanstack/react-query";

import { agentQueryKey, getAgent } from "../api/agents-api";

export function useAgent(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: agentQueryKey(workspaceId, agentId),
    queryFn: () => getAgent(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}
