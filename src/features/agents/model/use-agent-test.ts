import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createTestSession,
  getTestModels,
  getTestRun,
  getTestSession,
  listTestSessions,
  streamTestMessage,
  testModelsQueryKey,
  testRunQueryKey,
  testSessionQueryKey,
  testSessionsQueryKey,
  type TestMessageCreate,
  type TestMessageResponse,
  type TestSessionRead,
  type TestSessionCreate,
} from "../api/agent-test-api";

function mergeTestMessage(
  current: TestSessionRead | undefined,
  response: TestMessageResponse,
): TestSessionRead | undefined {
  if (!current) return current;
  const incoming = [
    response.user_message,
    ...(response.assistant_message ? [response.assistant_message] : []),
  ];
  const incomingIds = new Set(incoming.map((message) => message.id));
  const messages = [
    ...current.messages.filter((message) => !incomingIds.has(message.id)),
    ...incoming,
  ];
  const runs = [
    ...current.runs.filter((run) => run.id !== response.run.id),
    response.run,
  ];
  return {
    ...current,
    messages,
    runs,
    message_count: messages.length,
    updated_at: incoming.at(-1)?.created_at ?? current.updated_at,
  };
}

export function useTestModels(workspaceId: string) {
  return useQuery({
    queryKey: testModelsQueryKey(workspaceId),
    queryFn: getTestModels,
    enabled: Boolean(workspaceId),
    staleTime: 60_000,
  });
}

export function useTestSessions(workspaceId: string, agentId: string) {
  return useInfiniteQuery({
    queryKey: testSessionsQueryKey(workspaceId, agentId),
    queryFn: ({ pageParam }) => listTestSessions(agentId, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _pages, offset) =>
      lastPage.length === 50 ? offset + 50 : undefined,
    select: (data) => data.pages.flat(),
    enabled: Boolean(workspaceId && agentId),
  });
}

export function useTestSession(
  workspaceId: string,
  agentId: string,
  sessionId: string | null,
) {
  return useQuery({
    queryKey: testSessionQueryKey(workspaceId, agentId, sessionId ?? ""),
    queryFn: () => getTestSession(agentId, sessionId ?? ""),
    enabled: Boolean(workspaceId && agentId && sessionId),
  });
}

export function useTestRun(
  workspaceId: string,
  agentId: string,
  runId: string | null,
) {
  return useQuery({
    queryKey: testRunQueryKey(workspaceId, agentId, runId ?? ""),
    queryFn: () => getTestRun(agentId, runId ?? ""),
    enabled: Boolean(workspaceId && agentId && runId),
  });
}

export function useCreateTestSession(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: TestSessionCreate) => createTestSession(agentId, input),
    onSuccess: (session) => {
      queryClient.setQueryData(
        testSessionQueryKey(workspaceId, agentId, session.id),
        session,
      );
      void queryClient.invalidateQueries({
        queryKey: testSessionsQueryKey(workspaceId, agentId),
      });
    },
  });
}

export function useSendTestMessage(workspaceId: string, agentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      sessionId: string;
      message: TestMessageCreate;
      signal: AbortSignal;
      onDelta: (content: string) => void;
    }) =>
      streamTestMessage(
        agentId,
        input.sessionId,
        workspaceId,
        input.message,
        input.signal,
        {
          onStarted: (response) => {
            queryClient.setQueryData<TestSessionRead>(
              testSessionQueryKey(workspaceId, agentId, input.sessionId),
              (current) => mergeTestMessage(current, response),
            );
          },
          onDelta: input.onDelta,
        },
      ),
    onSuccess: (response, input) => {
      queryClient.setQueryData<TestSessionRead>(
        testSessionQueryKey(workspaceId, agentId, input.sessionId),
        (current) => mergeTestMessage(current, response),
      );
      void queryClient.invalidateQueries({
        queryKey: testSessionQueryKey(workspaceId, agentId, input.sessionId),
      });
      void queryClient.invalidateQueries({
        queryKey: testSessionsQueryKey(workspaceId, agentId),
      });
    },
    onError: (_error, input) => {
      void queryClient.invalidateQueries({
        queryKey: testSessionQueryKey(workspaceId, agentId, input.sessionId),
      });
    },
  });
}
