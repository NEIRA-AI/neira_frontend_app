import { useQuery } from "@tanstack/react-query";

import { agentsQueryKey, listAgents } from "../api/agents-api";

export function useListAgents(workspaceId: string) {
  return useQuery({
    queryKey: agentsQueryKey(workspaceId),
    queryFn: listAgents,
    enabled: Boolean(workspaceId),
  });
}
