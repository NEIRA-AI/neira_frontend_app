import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

type Schemas = components["schemas"];
export type NotificationSettings = Schemas["NotificationSettings"];
export type NotificationPreferences = Schemas["NotificationPreferences"];
export type NotificationPreferencesUpdate =
  Schemas["NotificationPreferencesUpdate"];
export type TelegramStartLink = Schemas["NotificationTelegramStartLink"];

const settingsPath = "/notifications/settings";

export const notificationSettingsKey = (userId: string) =>
  ["private", "notifications", userId, "settings"] as const;

export async function getNotificationSettings(signal: AbortSignal) {
  const { data } = await api.get<NotificationSettings>(settingsPath, {
    signal,
    workspace: false,
  });
  return data;
}

export async function saveNotificationSettings(
  input: NotificationPreferencesUpdate,
) {
  const { data } = await api.put<NotificationSettings>(settingsPath, input, {
    workspace: false,
  });
  return data;
}

export async function createTelegramLink() {
  const { data } = await api.post<TelegramStartLink>(
    `${settingsPath}/telegram/link`,
    null,
    {
      workspace: false,
    },
  );
  return data;
}

export async function confirmTelegramLink(challengeId: string) {
  const { data } = await api.post<NotificationSettings>(
    `${settingsPath}/telegram/confirm`,
    {
      challenge_id: challengeId,
    } satisfies Schemas["NotificationTelegramConfirmation"],
    { workspace: false },
  );
  return data;
}

export async function disconnectTelegram() {
  const { data } = await api.delete<NotificationSettings>(
    `${settingsPath}/telegram`,
    {
      workspace: false,
    },
  );
  return data;
}
