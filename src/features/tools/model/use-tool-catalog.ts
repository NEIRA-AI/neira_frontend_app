import { useQuery } from "@tanstack/react-query";

import { getToolCatalog, toolCatalogQueryKey } from "../api/tools-api";

export function useToolCatalog(workspaceId: string) {
  return useQuery({
    queryKey: toolCatalogQueryKey(workspaceId),
    queryFn: getToolCatalog,
    enabled: Boolean(workspaceId),
  });
}
