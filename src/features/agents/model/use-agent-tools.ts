import { useQuery } from "@tanstack/react-query";

import { agentToolsQueryKey, getAgentTools } from "../api/agent-tools-api";

export function useAgentTools(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: agentToolsQueryKey(workspaceId, agentId),
    queryFn: () => getAgentTools(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}
