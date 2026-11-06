import { useQuery } from "@tanstack/react-query";
import {
  agentConnectionsQueryKey,
  getAgentConnections,
} from "../api/agent-live-api";

export function useAgentConnections(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: agentConnectionsQueryKey(workspaceId, agentId),
    queryFn: () => getAgentConnections(agentId),
    enabled: Boolean(workspaceId && agentId),
    refetchInterval: 5000,
  });
}
