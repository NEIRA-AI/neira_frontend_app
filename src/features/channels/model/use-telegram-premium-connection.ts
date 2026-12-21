import {
  queryOptions,
  useMutation,
  useQueries,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";

import {
  channelsQueryKey,
  confirmTelegramPremiumRequest,
  createTelegramPremiumRequest,
  getTelegramPremiumRequest,
  type TelegramPremiumRequestInput,
  type TelegramPremiumLink,
} from "../api/channels-api";

export function useTelegramPremiumConnection(
  workspaceId: string,
  userId: string,
  {
    enabled,
    reconnectChannelId,
  }: { enabled: boolean; reconnectChannelId?: string },
) {
  const queryClient = useQueryClient();
  const initialRequestStarted = useRef(false);
  const [links, setLinks] = useState<{
    current: TelegramPremiumLink;
    ids: string[];
  }>();
  const create = useMutation({
    mutationFn: (input: TelegramPremiumRequestInput) =>
      createTelegramPremiumRequest(workspaceId, input),
    networkMode: "always",
    retry: false,
    gcTime: 0,
    onSuccess: (link) =>
      setLinks((previous) => ({
        current: link,
        ids: [...(previous?.ids ?? []), link.id],
      })),
  });
  const confirm = useMutation({
    mutationFn: (id: string) => confirmTelegramPremiumRequest(workspaceId, id),
    networkMode: "always",
    retry: false,
  });
  const requestEnabled = enabled && Boolean(userId && workspaceId);
  const createRequest = create.mutate;
  useEffect(() => {
    if (
      !requestEnabled ||
      reconnectChannelId ||
      initialRequestStarted.current
    ) {
      return;
    }
    initialRequestStarted.current = true;
    createRequest({});
  }, [createRequest, reconnectChannelId, requestEnabled]);

  // An earlier link can still complete in Telegram after a new link was issued.
  const statuses = useQueries({
    queries: (links?.ids ?? []).map((id) =>
      queryOptions({
        queryKey: ["private", "telegram-premium", userId, workspaceId, id],
        queryFn: ({ signal }) =>
          getTelegramPremiumRequest(workspaceId, id, signal),
        enabled: requestEnabled,
        refetchOnWindowFocus: true,
        refetchInterval: ({ state }) =>
          state.status === "error" ||
          state.data?.status === "completed" ||
          state.data?.status === "expired"
            ? false
            : 2500,
      }),
    ),
  });
  const status = statuses.at(-1);
  const request = status?.data ?? links?.current;
  const completedId =
    confirm.data?.id ??
    statuses.find(({ data }) => data?.status === "completed")?.data?.channel_id;

  useEffect(() => {
    if (!completedId) return;
    void queryClient.invalidateQueries({
      queryKey: channelsQueryKey(workspaceId),
    });
  }, [completedId, queryClient, workspaceId]);

  function refreshLink() {
    if (
      !requestEnabled ||
      create.isPending ||
      confirm.isPending ||
      completedId
    ) {
      return;
    }
    confirm.reset();
    createRequest(reconnectChannelId ? { channel_id: reconnectChannelId } : {});
  }

  return {
    request,
    url: links?.current.url,
    create,
    confirm,
    status,
    completedId,
    refreshLink,
  };
}
