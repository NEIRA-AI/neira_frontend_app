import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentWorkingHoursQueryKey,
  updateAgentWorkingHours,
  type AgentWorkingHoursUpdate,
} from "../api/agent-working-hours-api";
import { agentRepliesQueryKey } from "../api/agent-live-api";

export function useUpdateAgentWorkingHours(
  workspaceId: string,
  agentId: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AgentWorkingHoursUpdate) =>
      updateAgentWorkingHours(agentId, input),
    onSuccess: (data) => {
      queryClient.setQueryData(
        agentWorkingHoursQueryKey(workspaceId, agentId),
        data,
      );
      void queryClient.invalidateQueries({
        queryKey: agentRepliesQueryKey(workspaceId, agentId),
      });
    },
  });
}
