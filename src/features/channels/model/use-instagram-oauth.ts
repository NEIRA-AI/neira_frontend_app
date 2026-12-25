import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  confirmInstagramAttempt,
  getInstagramAttempt,
  startInstagramOAuth,
} from "../api/instagram-api";
import { updateChannelCache } from "./channel-cache";

export function useInstagramOAuth(
  workspaceId: string,
  userId: string,
  attemptId: string,
) {
  const cache = useQueryClient();
  const attempt = useQuery({
    queryKey: [
      "private",
      "channels",
      workspaceId,
      "instagram",
      userId,
      attemptId,
    ],
    enabled: Boolean(workspaceId && userId && attemptId),
    queryFn: ({ signal }) => getInstagramAttempt(attemptId, signal),
    retry: false,
    refetchInterval: ({ state }) => {
      const status = state.data?.status;
      return status === "pending" || status === "processing" ? 1500 : false;
    },
    refetchIntervalInBackground: true,
  });
  const start = useMutation({ mutationFn: startInstagramOAuth });
  const confirm = useMutation({
    mutationFn: ({ id, funnelId }: { id: string; funnelId: string | null }) =>
      confirmInstagramAttempt(id, funnelId),
    onSuccess: (channel) => updateChannelCache(cache, workspaceId, channel),
    onError: () => void attempt.refetch(),
  });
  return { attempt, start, confirm };
}
