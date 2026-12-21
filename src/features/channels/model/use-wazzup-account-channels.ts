import { useQuery, useQueryClient } from "@tanstack/react-query";

import { channelsQueryKey } from "../api/channels-api";
import { getWazzupChannels, wazzupAccountKey } from "../api/wazzup-api";

export function useWazzupAccountChannels(
  workspaceId: string,
  userId: string,
  accountId: string,
) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: wazzupAccountKey(workspaceId, userId, accountId),
    queryFn: ({ signal }) => getWazzupChannels(workspaceId, accountId, signal),
    enabled: Boolean(workspaceId && userId && accountId),
    refetchOnWindowFocus: false,
    retry: false,
    staleTime: 30_000,
  });
  async function refresh() {
    const result = await query.refetch();
    if (result.isSuccess) {
      void queryClient.invalidateQueries({
        queryKey: channelsQueryKey(workspaceId),
      });
    }
  }
  return { query, refresh };
}
