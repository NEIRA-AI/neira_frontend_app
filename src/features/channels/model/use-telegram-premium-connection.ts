import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate } from "react-router";

import { channelDetailsPath } from "@/shared/config/routes";

import {
  channelsQueryKey,
  confirmTelegramPremiumRequest,
  createTelegramPremiumRequest,
  getTelegramPremiumRequest,
  type TelegramPremiumRequestInput,
} from "../api/channels-api";

export function useTelegramPremiumConnection(
  workspaceId: string,
  userId: string,
  reconnecting: boolean,
) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (input: TelegramPremiumRequestInput) =>
      createTelegramPremiumRequest(workspaceId, input),
    networkMode: "always",
    retry: false,
    gcTime: 0,
  });
  const confirm = useMutation({
    mutationFn: (id: string) => confirmTelegramPremiumRequest(workspaceId, id),
    networkMode: "always",
    retry: false,
  });
  const requestId = create.data?.id ?? "";
  const status = useQuery({
    queryKey: ["private", "telegram-premium", userId, workspaceId, requestId],
    queryFn: ({ signal }) =>
      getTelegramPremiumRequest(workspaceId, requestId, signal),
    enabled: Boolean(userId && workspaceId && requestId),
    refetchOnWindowFocus: true,
    refetchInterval: ({ state }) =>
      state.status === "error" ||
      state.data?.status === "completed" ||
      state.data?.status === "expired"
        ? false
        : 2500,
  });
  const request = status.data ?? create.data;
  const completedId =
    confirm.data?.id ??
    (request?.status === "completed" ? request.channel_id : null);

  useEffect(() => {
    if (!completedId) return;
    void queryClient.invalidateQueries({
      queryKey: channelsQueryKey(workspaceId),
    });
    void navigate(channelDetailsPath(completedId), {
      replace: true,
      state: {
        channelNotice: reconnecting
          ? "premiumReconnectSuccess"
          : "connectSuccess",
      },
    });
  }, [completedId, navigate, queryClient, reconnecting, workspaceId]);

  return {
    request,
    url: create.data?.url,
    create,
    confirm,
    status,
  };
}
