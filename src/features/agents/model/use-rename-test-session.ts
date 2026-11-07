import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  renameTestSession,
  testSessionQueryKey,
  testSessionsQueryKey,
  type TestSessionRename,
} from "../api/agent-test-api";

export function useRenameTestSession(workspaceId: string, agentId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({
      sessionId,
      input,
    }: {
      sessionId: string;
      input: TestSessionRename;
    }) => renameTestSession(agentId, sessionId, input),
    onSuccess: (session) => {
      client.setQueryData(
        testSessionQueryKey(workspaceId, agentId, session.id),
        session,
      );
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
