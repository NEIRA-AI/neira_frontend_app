import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { reconnectWazzupChannel } from "../api/wazzup-api";
import { invalidateChannelCache, updateChannelCache } from "./channel-cache";
import { wazzupFailureKey } from "./channel-error";
import type { ChannelNoticeSink } from "./channel-notice";

export function useReconnectWazzupChannel(
  workspaceId: string,
  notify: ChannelNoticeSink,
) {
  const { t } = useTranslation("channels");
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: reconnectWazzupChannel,
    onMutate: () => notify({ kind: "loading", message: t("reconnecting") }),
    onSuccess: (channel) => {
      updateChannelCache(queryClient, workspaceId, channel);
      notify({ kind: "success", message: t("connectSuccess") });
    },
    onError: async (error, id) => {
      await invalidateChannelCache(queryClient, workspaceId, id);
      notify({
        kind: "error",
        message: t(wazzupFailureKey(error) ?? "connectFailed"),
      });
    },
  });
}
