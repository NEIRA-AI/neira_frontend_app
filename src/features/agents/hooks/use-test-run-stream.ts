import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";

import {
  getTestSession,
  observeTestRun,
  testSessionQueryKey,
  testSessionsQueryKey,
  type TestMessageResponse,
  type TestSessionRead,
} from "../api/agent-test-api";
import { mergeTestMessage } from "../model/use-agent-test";
import { useSmoothStreamingText } from "./use-smooth-streaming-text";

export function useTestRunStream(
  workspaceId: string,
  agentId: string,
  sessionId: string | null,
  session: TestSessionRead | undefined,
) {
  const queryClient = useQueryClient();
  const [pinned, setPinned] = useState<{
    sessionId: string;
    id: string;
  } | null>(null);
  const [interrupted, setInterrupted] = useState(false);
  const [reconnectKey, setReconnectKey] = useState(0);
  const [partial, setPartial] = useState<{
    sessionId: string;
    text: string;
  } | null>(null);
  const { visibleText, rawTextRef, append, complete, reset } =
    useSmoothStreamingText();
  const activeRun = session?.runs.find(
    (run) => run.status === "buffering" || run.status === "running",
  );
  const pinnedId = pinned?.sessionId === sessionId ? pinned.id : null;
  const runId = activeRun?.id ?? pinnedId;
  const merge = useCallback(
    (response: TestMessageResponse) => {
      if (!sessionId) return;
      queryClient.setQueryData<TestSessionRead>(
        testSessionQueryKey(workspaceId, agentId, sessionId),
        (current) => mergeTestMessage(current, response),
      );
    },
    [queryClient, workspaceId, agentId, sessionId],
  );
  const finish = useCallback(
    (response: TestMessageResponse) => {
      if (!sessionId) return;
      merge(response);
      setInterrupted(false);
      const clear = () => {
        reset();
        setPinned((current) =>
          current?.id === response.run.id ? null : current,
        );
      };
      if (response.run.status === "completed")
        complete(response.assistant_message?.content, clear);
      else {
        if (rawTextRef.current)
          setPartial({ sessionId, text: rawTextRef.current });
        clear();
      }
      void queryClient.invalidateQueries({
        queryKey: testSessionsQueryKey(workspaceId, agentId),
      });
    },
    [
      sessionId,
      merge,
      reset,
      complete,
      rawTextRef,
      queryClient,
      workspaceId,
      agentId,
    ],
  );

  useEffect(() => {
    if (!runId || !sessionId || !workspaceId) return;
    const controller = new AbortController();
    let first = true;
    void observeTestRun(agentId, runId, workspaceId, controller.signal, {
      onStarted: (response) => {
        if (controller.signal.aborted) return;
        if (first) {
          reset();
          setPartial(null);
          setInterrupted(false);
          setPinned({ sessionId, id: runId });
          first = false;
        }
        merge(response);
      },
      onDelta: append,
    })
      .then((response) => {
        if (!controller.signal.aborted) finish(response);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPinned({ sessionId, id: runId });
          setInterrupted(true);
        }
      });
    return () => controller.abort();
  }, [
    agentId,
    sessionId,
    workspaceId,
    runId,
    reconnectKey,
    reset,
    append,
    merge,
    finish,
  ]);

  useEffect(() => {
    if (!interrupted || !sessionId || !runId) return;
    let cancelled = false;
    const timer = window.setInterval(() => {
      void getTestSession(agentId, sessionId)
        .then((current) => {
          if (cancelled) return;
          queryClient.setQueryData(
            testSessionQueryKey(workspaceId, agentId, sessionId),
            current,
          );
          const run = current.runs.find((item) => item.id === runId);
          if (!run || run.status === "buffering" || run.status === "running")
            return;
          const users = current.messages.filter(
            (item) => item.run_id === runId && item.role === "user",
          );
          const user = users[0];
          if (user)
            finish({
              user_message: user,
              user_messages: users,
              assistant_message:
                current.messages.find(
                  (item) => item.run_id === runId && item.role === "assistant",
                ) ?? null,
              run,
            });
        })
        .catch(() => undefined);
    }, 2500);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [
    interrupted,
    agentId,
    sessionId,
    workspaceId,
    runId,
    queryClient,
    finish,
  ]);

  return {
    text: pinnedId ? visibleText : "",
    runId: pinnedId,
    active: Boolean(activeRun || pinnedId),
    buffering:
      activeRun?.status === "buffering" &&
      session?.message_buffering.message_buffering_enabled === true,
    interrupted: Boolean(pinnedId && interrupted),
    partial: partial?.sessionId === sessionId ? partial.text : null,
    reconnect: () => setReconnectKey((current) => current + 1),
  };
}
