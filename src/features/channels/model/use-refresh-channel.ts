import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { refreshChannel } from "../api/channels-api";
import { invalidateChannelCache, updateChannelCache } from "./channel-cache";
import { channelErrorCode, channelFailureKey } from "./channel-error";
import type { ChannelNoticeSink } from "./channel-notice";

export function useRefreshChannel(
  workspaceId: string,
  notify: ChannelNoticeSink,
) {
  const { t } = useTranslation("channels");
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: refreshChannel,
    onMutate: () => notify({ kind: "loading", message: t("refreshing") }),
    onSuccess: (channel) => {
      updateChannelCache(queryClient, workspaceId, channel);
      if (
        ((channel.provider === "telegram_premium" ||
          channel.provider === "hh") &&
          channel.status !== "active") ||
        channel.last_error_code === "wazzup_invalid_key" ||
        channel.last_error_code === "wazzup_key_permissions"
      ) {
        notify({
          kind: "error",
          message: t(
            channelFailureKey(channel.last_error_code, channel.provider) ??
              "refreshFailed",
          ),
        });
        return;
      }
      notify({ kind: "success", message: t("refreshSuccess") });
    },
    onError: async (error, { id, provider }) => {
      await invalidateChannelCache(queryClient, workspaceId, id);
      notify({
        kind: "error",
        message: t(
          channelFailureKey(channelErrorCode(error), provider) ??
            "refreshFailed",
        ),
      });
    },
  });
}
