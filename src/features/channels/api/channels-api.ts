import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type ChannelRead = components["schemas"]["ChannelRead"];
export type ChannelProvider = ChannelRead["provider"];
type ChannelTarget = Pick<ChannelRead, "id" | "provider" | "workspace_id">;
export type ChannelStatus = ChannelRead["status"];
export type TokenChannelProvider =
  components["schemas"]["ChannelValidate"]["provider"];
export type TelegramPremiumRequestInput =
  components["schemas"]["TelegramPremiumRequestCreate"];
export type TelegramPremiumRequest =
  components["schemas"]["TelegramPremiumRequestRead"];
export type TelegramPremiumLink =
  components["schemas"]["TelegramPremiumRequestCreated"];

export type ValidateChannelInput =
  | (components["schemas"]["ChannelValidate"] & {
      provider: Exclude<TokenChannelProvider, "vk_community">;
      group_id?: never;
    })
  | (components["schemas"]["ChannelValidate"] & {
      provider: "vk_community";
      group_id: number;
    });

export type ValidatedChannel = components["schemas"]["ChannelValidationRead"];

export type ConnectChannelInput = components["schemas"]["ChannelCreate"] &
  ValidateChannelInput;

export type UpdateChannelInput = components["schemas"]["ChannelUpdate"] & {
  id: string;
};

export const channelsQueryKey = (workspaceId: string) =>
  ["private", "channels", workspaceId] as const;

export const channelQueryKey = (workspaceId: string, channelId: string) =>
  ["private", "channels", workspaceId, channelId] as const;

function channelRequestConfig(workspaceId: string, provider?: ChannelProvider) {
  // HH may verify the manager, inspect and install a subscription, then
  // reconcile a lost response before the backend can report the outcome.
  return {
    workspace: true,
    workspaceScopeId: workspaceId,
    ...(provider === "hh" ? { timeout: 65_000 } : {}),
  };
}

export async function listChannels(): Promise<ChannelRead[]> {
  const { data } = await api.get<ChannelRead[]>("/channels", {
    workspace: true,
  });
  return data;
}

export async function getChannel(id: string): Promise<ChannelRead> {
  const { data } = await api.get<ChannelRead>(
    `/channels/${encodeURIComponent(id)}`,
    { workspace: true },
  );
  return data;
}

export async function validateChannel(
  workspaceId: string,
  input: ValidateChannelInput,
): Promise<ValidatedChannel> {
  const { data } = await api.post<ValidatedChannel>(
    "/channels/validate",
    input,
    channelRequestConfig(workspaceId, input.provider),
  );
  return data;
}

export async function connectChannel(
  workspaceId: string,
  input: ConnectChannelInput,
): Promise<ChannelRead> {
  const { data } = await api.post<ChannelRead>(
    "/channels",
    input,
    channelRequestConfig(workspaceId, input.provider),
  );
  return data;
}

export async function reconnectChannel({
  id,
  provider,
  workspace_id,
  token,
}: ChannelTarget &
  components["schemas"]["ChannelReconnect"]): Promise<ChannelRead> {
  const { data } = await api.post<ChannelRead>(
    `/channels/${encodeURIComponent(id)}/reconnect`,
    { token },
    channelRequestConfig(workspace_id, provider),
  );
  return data;
}

const hhOAuthPath = "/channels/hh/oauth";
export type HhOAuthStarted = components["schemas"]["HHOAuthStarted"];
export type HhOAuthConfirm = components["schemas"]["HHOAuthConfirm"];

export async function getHhOAuthStatus(workspaceId: string) {
  const { data } = await api.get<components["schemas"]["HHOAuthStatus"]>(
    `${hhOAuthPath}/status`,
    channelRequestConfig(workspaceId),
  );
  return data;
}

export async function startHhOAuth(
  workspaceId: string,
  input: components["schemas"]["HHOAuthStart"],
) {
  const { data } = await api.post<HhOAuthStarted>(
    `${hhOAuthPath}/start`,
    input,
    channelRequestConfig(workspaceId),
  );
  return data;
}

export async function completeHhOAuth(
  workspaceId: string,
  input: components["schemas"]["HHOAuthComplete"],
) {
  const { data } = await api.post<components["schemas"]["HHOAuthCompleted"]>(
    `${hhOAuthPath}/complete`,
    input,
    channelRequestConfig(workspaceId, "hh"),
  );
  return data;
}

export async function confirmHhOAuth(
  workspaceId: string,
  input: HhOAuthConfirm,
) {
  const { data } = await api.post<ChannelRead>(
    `${hhOAuthPath}/confirm`,
    input,
    channelRequestConfig(workspaceId, "hh"),
  );
  return data;
}

const telegramPremiumRequestsPath = "/channels/telegram-premium/requests";

export async function createTelegramPremiumRequest(
  workspaceId: string,
  input: TelegramPremiumRequestInput,
): Promise<TelegramPremiumLink> {
  const { data } = await api.post<TelegramPremiumLink>(
    telegramPremiumRequestsPath,
    input,
    channelRequestConfig(workspaceId),
  );
  return data;
}

export async function getTelegramPremiumRequest(
  workspaceId: string,
  id: string,
  signal: AbortSignal,
): Promise<TelegramPremiumRequest> {
  const { data } = await api.get<TelegramPremiumRequest>(
    `${telegramPremiumRequestsPath}/${encodeURIComponent(id)}`,
    { ...channelRequestConfig(workspaceId), signal },
  );
  return data;
}

export async function confirmTelegramPremiumRequest(
  workspaceId: string,
  id: string,
): Promise<ChannelRead> {
  const { data } = await api.post<ChannelRead>(
    `${telegramPremiumRequestsPath}/${encodeURIComponent(id)}/confirm`,
    undefined,
    channelRequestConfig(workspaceId),
  );
  return data;
}

export async function updateChannel({
  id,
  ...changes
}: UpdateChannelInput): Promise<ChannelRead> {
  const { data } = await api.patch<ChannelRead>(
    `/channels/${encodeURIComponent(id)}`,
    changes,
    { workspace: true },
  );
  return data;
}

export async function checkChannel({
  id,
  provider,
  workspace_id,
}: ChannelTarget): Promise<ChannelRead> {
  const { data } = await api.post<ChannelRead>(
    `/channels/${encodeURIComponent(id)}/check`,
    undefined,
    channelRequestConfig(workspace_id, provider),
  );
  return data;
}

export async function refreshChannel({
  id,
  provider,
  workspace_id,
}: ChannelTarget): Promise<ChannelRead> {
  const { data } = await api.post<ChannelRead>(
    `/channels/${encodeURIComponent(id)}/refresh`,
    undefined,
    channelRequestConfig(workspace_id, provider),
  );
  return data;
}

export async function disconnectChannel({
  id,
  provider,
  workspace_id,
}: ChannelTarget): Promise<ChannelRead> {
  const { data } = await api.post<ChannelRead>(
    `/channels/${encodeURIComponent(id)}/disconnect`,
    undefined,
    channelRequestConfig(workspace_id, provider),
  );
  return data;
}

export async function deleteChannel({
  id,
  provider,
  workspace_id,
}: ChannelTarget): Promise<void> {
  await api.delete(
    `/channels/${encodeURIComponent(id)}`,
    channelRequestConfig(workspace_id, provider),
  );
}
