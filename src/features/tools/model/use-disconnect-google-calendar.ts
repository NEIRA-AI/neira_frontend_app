import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  disconnectGoogleCalendar,
  googleCalendarQueryKey,
} from "../api/tools-api";

export function useDisconnectGoogleCalendar(workspaceId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: disconnectGoogleCalendar,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: googleCalendarQueryKey(workspaceId),
      }),
  });
}
