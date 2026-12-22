import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  aiCatalogQueryKey,
  aiSettingsQueryKey,
  syncAICatalog,
} from "../api/ai-settings-api";

export function useSyncAICatalog(userId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: syncAICatalog,
    gcTime: 0,
    onSuccess: (catalog) => {
      queryClient.setQueryData(aiCatalogQueryKey(userId), catalog);
      void queryClient.invalidateQueries({
        queryKey: aiSettingsQueryKey(userId),
      });
      void queryClient.invalidateQueries({ queryKey: ["private", "agents"] });
    },
  });
}
