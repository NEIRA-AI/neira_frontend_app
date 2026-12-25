import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { useAuth } from "@/features/auth";

import { getHhOAuthStatus, startHhOAuth } from "../api/channels-api";
import { channelErrorCode, hhOAuthFailureKey } from "./channel-error";
import { redirectToHh } from "./hh-oauth";

export function useStartHhOAuth(channelId?: string) {
  const { workspaceId, user } = useAuth();
  const workspace = workspaceId ?? "";
  const userId = user?.id ?? "";
  const [redirectError, setRedirectError] =
    useState<ReturnType<typeof redirectToHh>>();
  const status = useQuery({
    queryKey: ["private", "hh-oauth", userId, workspace],
    queryFn: () => getHhOAuthStatus(workspace),
    enabled: Boolean(userId && workspace),
    retry: false,
    networkMode: "always",
  });
  const start = useMutation({
    mutationFn: () =>
      startHhOAuth(workspace, channelId ? { channel_id: channelId } : {}),
    retry: false,
    gcTime: 0,
    networkMode: "always",
  });

  function signIn() {
    if (!status.data?.enabled || start.isPending) return;
    setRedirectError(undefined);
    // Per-call callbacks disappear if the dialog or workspace changes.
    start.mutate(undefined, {
      onSuccess: (data) =>
        setRedirectError(
          redirectToHh(data, { workspaceId: workspace, userId }, channelId),
        ),
      onSettled: (_, error) => {
        if (!error) start.reset();
      },
    });
  }

  return {
    status,
    signIn,
    starting: start.isPending,
    error: start.isError
      ? hhOAuthFailureKey(channelErrorCode(start.error))
      : redirectError,
  };
}
