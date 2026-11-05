import { useQuery } from "@tanstack/react-query";

import { listTimezones } from "../api/workspaces-api";

export function useTimezones(enabled: boolean) {
  return useQuery({
    queryKey: ["private", "workspace-timezones"],
    queryFn: listTimezones,
    enabled,
    staleTime: 60 * 60 * 1000,
  });
}
