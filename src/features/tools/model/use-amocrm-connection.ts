import { useQuery } from "@tanstack/react-query";

import { amoCrmConnectionKey, getAmoCrmConnection } from "../api/amocrm-api";

export function useAmoCrmConnection(workspaceId: string, enabled = true) {
  return useQuery({
    queryKey: amoCrmConnectionKey(workspaceId),
    queryFn: ({ signal }) => getAmoCrmConnection(workspaceId, signal),
    enabled: Boolean(workspaceId) && enabled,
    retry: false,
  });
}
