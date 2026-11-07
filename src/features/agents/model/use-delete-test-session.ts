import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  deleteTestSession,
  testSessionQueryKey,
  testSessionsQueryKey,
} from "../api/agent-test-api";

export function useDeleteTestSession(workspaceId: string, agentId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({
      sessionId,
      revision,
    }: {
      sessionId: string;
      revision: number;
    }) => deleteTestSession(agentId, sessionId, revision),
    onSuccess: (_response, { sessionId }) => {
      client.removeQueries({
        queryKey: testSessionQueryKey(workspaceId, agentId, sessionId),
        exact: true,
      });
      client.removeQueries({
        queryKey: ["private", "agents", workspaceId, agentId, "test-runs"],
      });
      void client.invalidateQueries({
        queryKey: testSessionsQueryKey(workspaceId, agentId),
        exact: true,
      });
    },
    onError: () => {
      void client.invalidateQueries({
        queryKey: testSessionsQueryKey(workspaceId, agentId),
      });
    },
  });
}
