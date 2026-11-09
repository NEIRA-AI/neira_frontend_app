import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  agentReplySettingsQueryKey,
  updateAgentReplySettings,
  type AgentReplySettingsUpdate,
} from "../api/agent-reply-settings-api";
import { agentRepliesQueryKey } from "../api/agent-live-api";

export function useUpdateAgentReplySettings(
  workspaceId: string,
  agentId: string,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AgentReplySettingsUpdate) =>
      updateAgentReplySettings(agentId, input),
    onSuccess: (data) => {
      queryClient.setQueryData(
        agentReplySettingsQueryKey(workspaceId, agentId),
        data,
      );
      void queryClient.invalidateQueries({
        queryKey: agentRepliesQueryKey(workspaceId, agentId),
      });
    },
  });
}
