import { useQuery } from "@tanstack/react-query";

import { aiSettingsQueryKey, getAISettings } from "../api/ai-settings-api";

export function useAISettings(userId: string, enabled: boolean) {
  return useQuery({
    queryKey: aiSettingsQueryKey(userId),
    queryFn: ({ signal }) => getAISettings(signal),
    enabled,
    gcTime: 0,
    retry: false,
  });
}
