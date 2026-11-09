import { useQuery } from "@tanstack/react-query";

import {
  agentWorkingHoursQueryKey,
  getAgentWorkingHours,
} from "../api/agent-working-hours-api";

export function useAgentWorkingHours(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: agentWorkingHoursQueryKey(workspaceId, agentId),
    queryFn: () => getAgentWorkingHours(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}
