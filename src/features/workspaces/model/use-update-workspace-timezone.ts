import { useMutation } from "@tanstack/react-query";
import axios from "axios";

import { useAuth } from "@/features/auth";

import { updateWorkspaceTimezone } from "../api/workspaces-api";

export function useUpdateWorkspaceTimezone() {
  const { updateCurrentUser, refreshCurrentUser } = useAuth();

  return useMutation({
    mutationFn: updateWorkspaceTimezone,
    onSuccess: (updated) => {
      updateCurrentUser((current) => ({
        ...current,
        workspaces: current.workspaces.map((workspace) =>
          workspace.id === updated.id ? updated : workspace,
        ),
      }));
    },
    onError: (error, { id }) => {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        void refreshCurrentUser({
          type: "after-delete",
          deletedWorkspaceId: id,
        }).catch(() => undefined);
      }
    },
  });
}
