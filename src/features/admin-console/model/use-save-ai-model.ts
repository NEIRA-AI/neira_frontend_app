import { useMutation, useQueryClient } from "@tanstack/react-query";

import { isAIConflict } from "../api/ai-admin-errors";
import {
  aiAdminQueryKey,
  saveAIModel,
  type AIModelUpdate,
} from "../api/ai-settings-api";

export function useSaveAIModel(userId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: AIModelUpdate }) =>
      saveAIModel(id, input),
    gcTime: 0,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: aiAdminQueryKey(userId) });
      void queryClient.invalidateQueries({ queryKey: ["private", "agents"] });
    },
    onError: (error) => {
      if (isAIConflict(error)) {
        void queryClient.invalidateQueries({
          queryKey: aiAdminQueryKey(userId),
        });
      }
    },
  });
}
