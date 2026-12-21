import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createWazzupAccount,
  wazzupAccountKey,
  wazzupAccountsKey,
  type WazzupAccount,
  type WazzupAccountInput,
} from "../api/wazzup-api";

export function useCreateWazzupAccount(workspaceId: string, userId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    gcTime: 0,
    mutationFn: (input: WazzupAccountInput) =>
      createWazzupAccount(workspaceId, input),
    onSuccess: (account) => {
      const { id, name, created_at, is_active } = account;
      queryClient.setQueryData(
        wazzupAccountKey(workspaceId, userId, id),
        account,
      );
      queryClient.setQueryData<WazzupAccount[]>(
        wazzupAccountsKey(workspaceId, userId),
        (accounts) =>
          accounts && [
            ...accounts.filter((item) => item.id !== id),
            { id, name, created_at, is_active },
          ],
      );
      void queryClient.invalidateQueries({
        queryKey: wazzupAccountsKey(workspaceId, userId),
        exact: true,
      });
    },
  });
}
