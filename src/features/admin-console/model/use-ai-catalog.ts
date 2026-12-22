import { useQuery } from "@tanstack/react-query";

import { aiCatalogQueryKey, getAICatalog } from "../api/ai-settings-api";

export function useAICatalog(userId: string, enabled: boolean) {
  return useQuery({
    queryKey: aiCatalogQueryKey(userId),
    queryFn: ({ signal }) => getAICatalog(signal),
    enabled,
    gcTime: 0,
    retry: false,
  });
}
