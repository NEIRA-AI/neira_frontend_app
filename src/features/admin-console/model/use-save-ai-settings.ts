import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  aiCatalogQueryKey,
  aiSettingsQueryKey,
  saveAISettings,
} from "../api/ai-settings-api";

export function useSaveAISettings(userId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveAISettings,
    gcTime: 0,
    onSuccess: (settings) => {
      queryClient.setQueryData(aiSettingsQueryKey(userId), settings);
      void queryClient.invalidateQueries({
        queryKey: aiCatalogQueryKey(userId),
      });
      void queryClient.invalidateQueries({ queryKey: ["private", "agents"] });
    },
  });
}
