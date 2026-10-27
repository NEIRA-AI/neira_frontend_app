import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentQueryKey,
  agentsQueryKey,
  deleteAgent,
  type AgentRead,
} from "../api/agents-api";

export function useDeleteAgent(workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAgent,
    onSuccess: (_data, id) => {
      queryClient.setQueryData<AgentRead[]>(
        agentsQueryKey(workspaceId),
        (current) => current?.filter((item) => item.id !== id),
      );
      queryClient.removeQueries({ queryKey: agentQueryKey(workspaceId, id) });
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
      });
    },
  });
}
