import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  confirmTelegramLink,
  createTelegramLink,
  disconnectTelegram,
  notificationSettingsKey,
  type NotificationSettings,
} from "../api/notification-settings-api";

type TelegramAction =
  | { type: "start" }
  | { type: "confirm"; challengeId: string }
  | { type: "disconnect" };

export function useTelegramNotificationConnection(userId: string) {
  const client = useQueryClient();
  const queryKey = notificationSettingsKey(userId);
  return useMutation({
    gcTime: 0,
    mutationFn: async (action: TelegramAction) => {
      switch (action.type) {
        case "start":
          return { link: await createTelegramLink() };
        case "confirm":
          return { settings: await confirmTelegramLink(action.challengeId) };
        case "disconnect":
          return { settings: await disconnectTelegram() };
      }
    },
    onSuccess: async (result) => {
      const { settings } = result;
      if (settings) {
        await client.cancelQueries({ queryKey });
        client.setQueryData<NotificationSettings>(queryKey, (current) =>
          current ? { ...current, telegram: settings.telegram } : settings,
        );
      } else {
        await client.invalidateQueries({ queryKey });
      }
    },
    onError: () => client.invalidateQueries({ queryKey }),
  });
}
