import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentQueryKey,
  agentsQueryKey,
  createPromptVersion,
  promptVersionQueryKey,
  promptVersionsQueryKey,
} from "../api/agents-api";

export function useCreatePromptVersion(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => createPromptVersion(agentId, content),
    onSuccess: (version) => {
      queryClient.setQueryData(
        promptVersionQueryKey(workspaceId, agentId, version.id),
        version,
      );
      void queryClient.invalidateQueries({
        queryKey: promptVersionsQueryKey(workspaceId, agentId),
      });
      void queryClient.invalidateQueries({
        queryKey: agentQueryKey(workspaceId, agentId),
        exact: true,
      });
      void queryClient.invalidateQueries({
        queryKey: agentsQueryKey(workspaceId),
        exact: true,
      });
    },
  });
}
