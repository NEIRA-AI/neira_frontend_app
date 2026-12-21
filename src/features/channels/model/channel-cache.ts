import type { QueryClient } from "@tanstack/react-query";

import {
  channelQueryKey,
  channelsQueryKey,
  type ChannelRead,
} from "../api/channels-api";
import { wazzupWorkspaceKey } from "../api/wazzup-api";

export function updateChannelCache(
  queryClient: QueryClient,
  workspaceId: string,
  channel: ChannelRead,
) {
  if (channel.workspace_id !== workspaceId) return;
  queryClient.setQueryData(channelQueryKey(workspaceId, channel.id), channel);
  void queryClient.invalidateQueries({
    queryKey: channelsQueryKey(workspaceId),
  });
  if (channel.provider === "whatsapp_wazzup") {
    void queryClient.invalidateQueries({
      queryKey: wazzupWorkspaceKey(workspaceId),
    });
  }
}

export async function invalidateChannelCache(
  queryClient: QueryClient,
  workspaceId: string,
  channelId: string,
) {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: channelQueryKey(workspaceId, channelId),
    }),
    queryClient.invalidateQueries({
      queryKey: channelsQueryKey(workspaceId),
    }),
  ]);
}
