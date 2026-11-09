import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  agentQueryKey,
  agentsQueryKey,
  updateAgentDetails,
  type AgentRead,
  type AgentDetailsUpdate,
} from "../api/agents-api";

export function useUpdateAgentDetails(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AgentDetailsUpdate) =>
      updateAgentDetails(agentId, input),
    onSuccess: (agent) => {
      queryClient.setQueryData(agentQueryKey(workspaceId, agentId), agent);
      queryClient.setQueryData<AgentRead[]>(
        agentsQueryKey(workspaceId),
        (current) =>
          current?.map((item) => (item.id === agentId ? agent : item)),
      );
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
        exact: true,
      });
    },
  });
}
