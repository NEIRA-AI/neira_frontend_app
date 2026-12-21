import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import {
  checkWazzupAccount,
  wazzupAccountKey,
  wazzupAccountsKey,
  type WazzupAccount,
  type WazzupAccountChannels,
} from "../api/wazzup-api";
import { wazzupFailureKey } from "./channel-error";
import type { ChannelNoticeSink } from "./channel-notice";

export function useCheckWazzupAccount(
  workspaceId: string,
  userId: string,
  notify: ChannelNoticeSink,
) {
  const { t } = useTranslation("channels");
  const queryClient = useQueryClient();
  const listKey = wazzupAccountsKey(workspaceId, userId);
  return useMutation({
    mutationFn: (accountId: string) =>
      checkWazzupAccount(workspaceId, accountId),
    onMutate: () =>
      notify({ kind: "loading", message: t("checkingConnection") }),
    onSuccess: async (account) => {
      const key = wazzupAccountKey(workspaceId, userId, account.id);
      await Promise.all([
        queryClient.cancelQueries({ queryKey: listKey, exact: true }),
        queryClient.cancelQueries({ queryKey: key }),
      ]);
      queryClient.setQueryData<WazzupAccount[]>(listKey, (accounts) =>
        accounts?.map((item) => (item.id === account.id ? account : item)),
      );
      queryClient.setQueryData<WazzupAccountChannels>(
        key,
        (current) => current && { ...current, ...account },
      );
      notify({
        kind: account.is_active ? "success" : "error",
        message: t(account.is_active ? "checkSuccess" : "wazzupCheckInactive"),
      });
    },
    onError: (error) =>
      notify({
        kind: "error",
        message: t(wazzupFailureKey(error) ?? "wazzupCheckFailed"),
      }),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: listKey, exact: true }),
  });
}
