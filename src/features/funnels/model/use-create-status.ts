import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createStatus, funnelsQueryKey } from "../api/funnels-api";

export function useCreateStatus(workspaceId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createStatus,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: funnelsQueryKey(workspaceId) }),
  });
}
