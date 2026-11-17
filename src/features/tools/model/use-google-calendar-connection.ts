import { useQuery } from "@tanstack/react-query";

import {
  getGoogleCalendarConnection,
  googleCalendarQueryKey,
} from "../api/tools-api";

export function useGoogleCalendarConnection(
  workspaceId: string,
  enabled = true,
) {
  return useQuery({
    queryKey: googleCalendarQueryKey(workspaceId),
    queryFn: ({ signal }) => getGoogleCalendarConnection(signal),
    enabled: Boolean(workspaceId) && enabled,
    retry: false,
    staleTime: 30_000,
  });
}
