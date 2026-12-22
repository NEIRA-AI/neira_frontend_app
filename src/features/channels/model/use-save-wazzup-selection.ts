import { useMutation, useQueryClient } from "@tanstack/react-query";

import { channelsQueryKey } from "../api/channels-api";
import {
  saveWazzupChannels,
  wazzupAccountKey,
  type WazzupChannelSelection,
} from "../api/wazzup-api";

export function useSaveWazzupSelection(
  workspaceId: string,
  userId: string,
  accountId: string,
) {
  const queryClient = useQueryClient();
  const key = wazzupAccountKey(workspaceId, userId, accountId);
  return useMutation({
    mutationFn: (input: WazzupChannelSelection) =>
      saveWazzupChannels(workspaceId, accountId, input),
    onMutate: () => queryClient.cancelQueries({ queryKey: key }),
    onSuccess: (account) => {
      queryClient.setQueryData(key, account);
      void queryClient.invalidateQueries({
        queryKey: channelsQueryKey(workspaceId),
      });
    },
  });
}
