import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

import {
  conversationAgentQueryKey,
  getConversationAgent,
  messagesQueryKey,
  patchConversationAgent,
  type ConversationAgent,
} from "../api/conversations-api";

export type ConversationAgentControl = {
  agent: ConversationAgent;
  isSaving: boolean;
  hasError: boolean;
  togglePause: () => Promise<boolean>;
};

export function useConversationAgent(
  workspaceId: string,
  conversationId: string,
  enabled: boolean,
): ConversationAgentControl | null {
  const queryClient = useQueryClient();
  const key = conversationAgentQueryKey(workspaceId, conversationId);
  const { data: agent } = useQuery({
    queryKey: key,
    queryFn: () => getConversationAgent(workspaceId, conversationId),
    enabled,
  });
  const mutation = useMutation({
    mutationFn: (current: ConversationAgent) =>
      patchConversationAgent(workspaceId, conversationId, {
        binding_id: current.binding_id,
        paused: !current.paused,
      }),
    onSuccess: async (updated) => {
      await queryClient.cancelQueries({ queryKey: key });
      queryClient.setQueryData(key, updated);
      void queryClient.invalidateQueries({
        queryKey: messagesQueryKey(workspaceId, conversationId),
      });
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        void queryClient.invalidateQueries({ queryKey: key });
      }
    },
  });

  if (!enabled || !agent) return null;
  return {
    agent,
    isSaving: mutation.isPending,
    hasError: mutation.isError,
    async togglePause() {
      try {
        await mutation.mutateAsync(agent);
        return true;
      } catch {
        return false;
      }
    },
  };
}
