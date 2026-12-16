import { useQuery } from "@tanstack/react-query";

import { aiSettingsQueryKey, getAISettings } from "../api/ai-settings-api";

export function useAISettings(userId: string) {
  return useQuery({
    queryKey: aiSettingsQueryKey(userId),
    queryFn: ({ signal }) => getAISettings(signal),
    gcTime: 0,
    retry: false,
  });
}
