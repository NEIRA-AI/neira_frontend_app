import { useInfiniteQuery } from "@tanstack/react-query";
import { agentRepliesQueryKey, listAgentReplies } from "../api/agent-live-api";

export function useAgentReplies(
  workspaceId: string,
  agentId: string,
  needsAttention = false,
) {
  return useInfiniteQuery({
    queryKey: [
      ...agentRepliesQueryKey(workspaceId, agentId),
      "list",
      needsAttention,
    ],
    queryFn: ({ pageParam }) =>
      listAgentReplies(agentId, pageParam, needsAttention),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.next_cursor ?? undefined,
    enabled: Boolean(workspaceId && agentId),
    refetchInterval: 5000,
  });
}
