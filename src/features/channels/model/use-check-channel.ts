import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { checkChannel } from "../api/channels-api";
import { invalidateChannelCache, updateChannelCache } from "./channel-cache";
import { channelErrorCode, channelFailureKey } from "./channel-error";
import type { ChannelNoticeSink } from "./channel-notice";

export function useCheckChannel(
  workspaceId: string,
  notify: ChannelNoticeSink,
) {
  const { t } = useTranslation("channels");
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: checkChannel,
    onMutate: () =>
      notify({ kind: "loading", message: t("checkingConnection") }),
    onSuccess: (channel) => {
      updateChannelCache(queryClient, workspaceId, channel);
      const available =
        channel.status === "active" ||
        (channel.provider === "whatsapp_wazzup" &&
          channel.status === "pending" &&
          !channel.last_error_code);
      notify({
        kind: available ? "success" : "error",
        message: t(
          available
            ? "checkSuccess"
            : (channelFailureKey(channel.last_error_code, channel.provider) ??
                "checkFailed"),
        ),
      });
    },
    onError: async (error, { id, provider }) => {
      await invalidateChannelCache(queryClient, workspaceId, id);
      notify({
        kind: "error",
        message: t(
          channelFailureKey(channelErrorCode(error), provider) ?? "checkFailed",
        ),
      });
    },
  });
}
