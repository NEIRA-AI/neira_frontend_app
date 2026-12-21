import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

import type { ChannelRead } from "./channels-api";

export type WazzupAccount = components["schemas"]["WazzupAccountRead"];
export type WazzupAccountChannels =
  components["schemas"]["WazzupAccountChannelsRead"];
export type WazzupChannel = components["schemas"]["WazzupChannelRead"];
export type WazzupAccountInput = components["schemas"]["WazzupAccountCreate"];
export type WazzupApiKeyInput = components["schemas"]["WazzupApiKey"];
export type WazzupChannelSelection =
  components["schemas"]["WazzupChannelSelection"];

const accountsPath = "/channels/wazzup/accounts";

function accountPath(accountId: string) {
  return `${accountsPath}/${encodeURIComponent(accountId)}`;
}

export const wazzupWorkspaceKey = (workspaceId: string) =>
  ["private", "wazzupAccounts", workspaceId] as const;

export const wazzupAccountsKey = (workspaceId: string, userId: string) =>
  [...wazzupWorkspaceKey(workspaceId), userId] as const;

export const wazzupAccountKey = (
  workspaceId: string,
  userId: string,
  accountId: string,
) => [...wazzupAccountsKey(workspaceId, userId), accountId] as const;

export async function listWazzupAccounts(
  workspaceId: string,
  signal: AbortSignal,
) {
  const { data } = await api.get<WazzupAccount[]>(accountsPath, {
    workspace: true,
    workspaceScopeId: workspaceId,
    signal,
  });
  return data;
}

export async function getWazzupChannels(
  workspaceId: string,
  accountId: string,
  signal: AbortSignal,
) {
  const { data } = await api.get<WazzupAccountChannels>(
    `${accountPath(accountId)}/channels`,
    {
      workspace: true,
      workspaceScopeId: workspaceId,
      signal,
    },
  );
  return data;
}

export async function checkWazzupAccount(
  workspaceId: string,
  accountId: string,
) {
  const { data } = await api.post<WazzupAccount>(
    `${accountPath(accountId)}/check`,
    null,
    {
      workspace: true,
      workspaceScopeId: workspaceId,
    },
  );
  return data;
}

export async function installWazzupWebhook(
  workspaceId: string,
  accountId: string,
) {
  await api.put(`${accountPath(accountId)}/webhook`, null, {
    workspace: true,
    workspaceScopeId: workspaceId,
  });
}

export async function reconnectWazzupChannel(id: string) {
  const { data } = await api.post<ChannelRead>(
    `/channels/${encodeURIComponent(id)}/wazzup/reconnect`,
    undefined,
    { workspace: true },
  );
  return data;
}

export async function createWazzupAccount(
  workspaceId: string,
  input: WazzupAccountInput,
) {
  const { data } = await api.post<WazzupAccountChannels>(accountsPath, input, {
    workspace: true,
    workspaceScopeId: workspaceId,
  });
  return data;
}

export async function saveWazzupChannels(
  workspaceId: string,
  accountId: string,
  input: WazzupChannelSelection,
) {
  const { data } = await api.put<WazzupAccountChannels>(
    `${accountPath(accountId)}/channels`,
    input,
    {
      workspace: true,
      workspaceScopeId: workspaceId,
    },
  );
  return data;
}

export async function replaceWazzupKey(
  workspaceId: string,
  accountId: string,
  input: WazzupApiKeyInput,
) {
  const { data } = await api.put<WazzupAccountChannels>(
    `${accountPath(accountId)}/api-key`,
    input,
    {
      workspace: true,
      workspaceScopeId: workspaceId,
    },
  );
  return data;
}

export async function deleteWazzupAccount(
  workspaceId: string,
  accountId: string,
) {
  await api.delete(accountPath(accountId), {
    workspace: true,
    workspaceScopeId: workspaceId,
  });
}
