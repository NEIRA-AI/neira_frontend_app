import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  notificationSettingsKey,
  saveNotificationSettings,
  type NotificationSettings,
} from "../api/notification-settings-api";

export function useSaveNotificationSettings(userId: string) {
  const client = useQueryClient();
  const queryKey = notificationSettingsKey(userId);
  return useMutation({
    mutationFn: saveNotificationSettings,
    onSuccess: async (settings) => {
      await client.cancelQueries({ queryKey });
      client.setQueryData<NotificationSettings>(queryKey, (current) =>
        current
          ? {
              ...current,
              preferences: settings.preferences,
              revision: settings.revision,
            }
          : settings,
      );
    },
  });
}
