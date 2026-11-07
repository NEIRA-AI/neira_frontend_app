import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateTestConfiguration,
  testSessionQueryKey,
  testSessionsQueryKey,
  type TestSessionConfigurationUpdate,
} from "../api/agent-test-api";

export function useUpdateTestConfiguration(
  workspaceId: string,
  agentId: string,
) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({
      sessionId,
      input,
    }: {
      sessionId: string;
      input: TestSessionConfigurationUpdate;
    }) => updateTestConfiguration(agentId, sessionId, input),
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
    onError: (_error, { sessionId }) => {
      void client.invalidateQueries({
        queryKey: testSessionQueryKey(workspaceId, agentId, sessionId),
      });
    },
  });
}
