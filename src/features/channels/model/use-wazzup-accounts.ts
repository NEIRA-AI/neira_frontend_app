import { useQuery } from "@tanstack/react-query";

import { listWazzupAccounts, wazzupAccountsKey } from "../api/wazzup-api";

export function useWazzupAccounts(workspaceId: string, userId: string) {
  return useQuery({
    queryKey: wazzupAccountsKey(workspaceId, userId),
    queryFn: ({ signal }) => listWazzupAccounts(workspaceId, signal),
    enabled: Boolean(workspaceId && userId),
  });
}
