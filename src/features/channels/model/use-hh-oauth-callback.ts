import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

import { channelDetailsPath } from "@/shared/config/routes";

import {
  channelsQueryKey,
  completeHhOAuth,
  confirmHhOAuth,
  type HhOAuthConfirm,
} from "../api/channels-api";
import { updateChannelCache } from "./channel-cache";
import { channelErrorCode, hhOAuthFailureKey } from "./channel-error";
import { takeHhOAuthCallback, type HhOAuthScope } from "./hh-oauth";

async function exchange(scope: HhOAuthScope) {
  const callback = takeHhOAuthCallback(scope);
  if (callback.error) {
    return { channelId: callback.channelId, error: callback.error } as const;
  }
  const { channelId, input } = callback;
  try {
    const { request_id, profile } = await completeHhOAuth(
      scope.workspaceId,
      input,
    );
    return { channelId, request_id, profile, error: null } as const;
  } catch (error) {
    // Keep the Axios config containing the code out of the mutation cache.
    return {
      channelId,
      error: hhOAuthFailureKey(channelErrorCode(error)),
    } as const;
  }
}

export function useHhOAuthCallback(scope: HhOAuthScope) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { workspaceId } = scope;
  const started = useRef(false);
  const { mutate, data, isError } = useMutation({
    mutationFn: () => exchange(scope),
    retry: false,
    networkMode: "always",
    gcTime: 0,
  });
  useEffect(() => {
    // StrictMode replays effects. Never exchange a code twice.
    if (started.current) return;
    started.current = true;
    mutate();
  }, [mutate]);

  const confirm = useMutation({
    mutationFn: (input: HhOAuthConfirm) => confirmHhOAuth(workspaceId, input),
    retry: false,
    networkMode: "always",
    gcTime: 0,
    onSuccess: (channel) =>
      updateChannelCache(queryClient, workspaceId, channel),
    onError: () =>
      queryClient.invalidateQueries({
        queryKey: channelsQueryKey(workspaceId),
      }),
  });

  const channelId = data?.channelId;
  const preview = data?.error === null ? data : null;
  const error = confirm.isError
    ? hhOAuthFailureKey(channelErrorCode(confirm.error))
    : isError
      ? "hhOAuthFailed"
      : data?.error;

  function finish(settings?: Pick<HhOAuthConfirm, "name" | "funnel_id">) {
    if (!preview || !confirm.isIdle) return;
    confirm.mutate(
      { request_id: preview.request_id, ...(channelId ? {} : settings) },
      {
        onSuccess: (channel) => {
          void navigate(channelDetailsPath(channel.id), {
            replace: true,
            state:
              channel.status === "active"
                ? {
                    channelNotice: channelId
                      ? "reconnectSuccess"
                      : "connectSuccess",
                  }
                : null,
          });
        },
      },
    );
  }

  return {
    channelId,
    error,
    profile: preview?.profile,
    busy: confirm.isPending || confirm.isSuccess,
    finish,
  };
}
