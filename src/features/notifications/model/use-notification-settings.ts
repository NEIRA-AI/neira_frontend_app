import { useQuery } from "@tanstack/react-query";

import {
  getNotificationSettings,
  notificationSettingsKey,
} from "../api/notification-settings-api";

export function useNotificationSettings(userId: string) {
  return useQuery({
    queryKey: notificationSettingsKey(userId),
    queryFn: ({ signal }) => getNotificationSettings(signal),
    refetchInterval: ({ state }) =>
      state.data?.telegram.pending ? 2500 : false,
  });
}
