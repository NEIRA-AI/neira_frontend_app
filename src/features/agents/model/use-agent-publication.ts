import { useQuery } from "@tanstack/react-query";
import {
  getAgentPublication,
  publicationQueryKey,
} from "../api/agent-live-api";

export function useAgentPublication(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: publicationQueryKey(workspaceId, agentId),
    queryFn: () => getAgentPublication(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}
