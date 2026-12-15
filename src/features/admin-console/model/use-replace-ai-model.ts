import { useMutation, useQueryClient } from "@tanstack/react-query";

import { isAgentModelQuery } from "@/features/agents";

import {
  aiAdminQueryKey,
  previewModelReplacement,
  replaceModel,
} from "../api/ai-settings-api";

export function useReplaceAIModel(userId: string) {
  const queryClient = useQueryClient();
  const preview = useMutation({
    mutationFn: previewModelReplacement,
    gcTime: 0,
  });
  const apply = useMutation({
    mutationFn: replaceModel,
    gcTime: 0,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: aiAdminQueryKey(userId) });
      void queryClient.invalidateQueries({
        predicate: ({ queryKey }) => isAgentModelQuery(queryKey),
      });
    },
  });
  return { preview, apply };
}
