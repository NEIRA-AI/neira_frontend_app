import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

import type { ChannelRead } from "./channels-api";

type InstagramOAuthStatus = components["schemas"]["InstagramOAuthStatus"];
type InstagramOAuthStarted = components["schemas"]["InstagramOAuthStarted"];

const path = "/channels/instagram/oauth";
const attemptPath = (id: string) =>
  `${path}/attempts/${encodeURIComponent(id)}`;

export async function startInstagramOAuth(channelId?: string) {
  const { data } = await api.post<InstagramOAuthStarted>(
    `${path}/start`,
    { channel_id: channelId },
    { workspace: true },
  );
  return data;
}

export async function getInstagramAttempt(id: string, signal: AbortSignal) {
  const { data } = await api.get<InstagramOAuthStatus>(attemptPath(id), {
    workspace: true,
    signal,
  });
  return data;
}

export async function confirmInstagramAttempt(
  id: string,
  funnelId: string | null,
) {
  const { data } = await api.post<ChannelRead>(
    `${attemptPath(id)}/confirm`,
    { funnel_id: funnelId },
    { workspace: true },
  );
  return data;
}
