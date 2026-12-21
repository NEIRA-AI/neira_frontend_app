import { useMutation, useQueryClient } from "@tanstack/react-query";

import { channelsQueryKey } from "../api/channels-api";
import {
  replaceWazzupKey,
  wazzupAccountKey,
  wazzupAccountsKey,
  type WazzupApiKeyInput,
} from "../api/wazzup-api";

export function useReplaceWazzupKey(
  workspaceId: string,
  userId: string,
  accountId: string,
) {
  const queryClient = useQueryClient();
  const key = wazzupAccountKey(workspaceId, userId, accountId);
  return useMutation({
    gcTime: 0,
    mutationFn: (input: WazzupApiKeyInput) =>
      replaceWazzupKey(workspaceId, accountId, input),
    onMutate: () => queryClient.cancelQueries({ queryKey: key }),
    onSuccess: (account) => {
      queryClient.setQueryData(key, account);
      void queryClient.invalidateQueries({
        queryKey: wazzupAccountsKey(workspaceId, userId),
        exact: true,
      });
      void queryClient.invalidateQueries({
        queryKey: channelsQueryKey(workspaceId),
      });
    },
  });
}
