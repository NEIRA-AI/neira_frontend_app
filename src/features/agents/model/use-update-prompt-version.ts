import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentQueryKey,
  agentsQueryKey,
  promptVersionQueryKey,
  promptVersionsQueryKey,
  updatePromptVersion,
} from "../api/agents-api";

type UpdatePromptVersionInput = {
  versionId: string;
  content: string;
  expectedRevision: number;
};

export function useUpdatePromptVersion(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      versionId,
      content,
      expectedRevision,
    }: UpdatePromptVersionInput) =>
      updatePromptVersion(agentId, versionId, content, expectedRevision),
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
