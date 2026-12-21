import { useMutation } from "@tanstack/react-query";

import { installWazzupWebhook } from "../api/wazzup-api";

export function useInstallWazzupWebhook(
  workspaceId: string,
  accountId: string,
) {
  return useMutation({
    mutationFn: () => installWazzupWebhook(workspaceId, accountId),
  });
}
