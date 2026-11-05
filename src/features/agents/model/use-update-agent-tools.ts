import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentToolsQueryKey,
  updateAgentTools,
  type AgentToolsUpdate,
} from "../api/agent-tools-api";

export function useUpdateAgentTools(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AgentToolsUpdate) => updateAgentTools(agentId, input),
    onSuccess: (data) => {
      queryClient.setQueryData(agentToolsQueryKey(workspaceId, agentId), data);
    },
  });
}
