import { useMutation, useQueryClient } from "@tanstack/react-query";

import { channelsQueryKey } from "../api/channels-api";
import {
  deleteWazzupAccount,
  wazzupAccountKey,
  wazzupAccountsKey,
  type WazzupAccount,
} from "../api/wazzup-api";

export function useDeleteWazzupAccount(
  workspaceId: string,
  userId: string,
  accountId: string,
) {
  const queryClient = useQueryClient();
  const key = wazzupAccountKey(workspaceId, userId, accountId);
  const listKey = wazzupAccountsKey(workspaceId, userId);
  return useMutation({
    mutationFn: () => deleteWazzupAccount(workspaceId, accountId),
    onMutate: () => queryClient.cancelQueries({ queryKey: key }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: key });
      queryClient.setQueryData<WazzupAccount[]>(listKey, (accounts) =>
        accounts?.filter((account) => account.id !== accountId),
      );
      void queryClient.invalidateQueries({ queryKey: listKey, exact: true });
      void queryClient.invalidateQueries({
        queryKey: channelsQueryKey(workspaceId),
      });
    },
  });
}
