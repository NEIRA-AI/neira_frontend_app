import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import {
  MessageSquareText,
  Plus,
  RotateCcw,
  SendHorizontal,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/select";

import {
  getTestSession,
  testSessionQueryKey,
  type TestMessageRead,
} from "../api/agent-test-api";
import type { ModelParameters } from "../api/agents-api";
import {
  MIN_CHAT_WIDTH,
  useResizableAgentChat,
} from "../hooks/use-resizable-agent-chat";
import { useSmoothStreamingText } from "../hooks/use-smooth-streaming-text";
import {
  useCreateTestSession,
  useSendTestMessage,
  useTestModels,
  useTestSession,
  useTestSessions,
} from "../model/use-agent-test";
import { usePromptVersions } from "../model/use-prompt-versions";
import { testRunErrorKey } from "./agent-test-labels";
import { AgentTestRunDialog } from "./agent-test-run-dialog";
import { useAgentTools } from "../model/use-agent-tools";
import { toolConfigurationKey } from "./tool-configuration";
import type { ModelConfiguration } from "./model-configuration";
import { ModelConfigurationPopover } from "./model-configuration-popover";

type AgentChatPanelProps = {
  agentId: string;
  agentName: string;
  defaultModelId: string;
  defaultModelParameters: ModelParameters;
  canManage: boolean;
  hasUnsavedPrompt: boolean;
  workspaceId: string;
};

type PendingMessage = { content: string; clientId: string };
const NEW_SESSION = "__new__";

export function AgentChatPanel({
  agentId,
  agentName,
  defaultModelId,
  defaultModelParameters,
  canManage,
  hasUnsavedPrompt,
  workspaceId,
}: AgentChatPanelProps) {
  const { t, i18n } = useTranslation("agents");
  const queryClient = useQueryClient();
  const testWorkspaceId = canManage ? workspaceId : "";
  const modelsQuery = useTestModels(testWorkspaceId);
  const toolsQuery = useAgentTools(testWorkspaceId, agentId);
  const versionsQuery = usePromptVersions(testWorkspaceId, agentId);
  const sessionsQuery = useTestSessions(testWorkspaceId, agentId);
  const [sessionOverride, setSessionOverride] = useState<
    string | null | undefined
  >(undefined);
  const [draftVersionId, setDraftVersionId] = useState<string | null>(null);
  const [draftModelConfiguration, setDraftModelConfiguration] =
    useState<ModelConfiguration | null>(null);
  const [draft, setDraft] = useState("");
  const [pendingMessage, setPendingMessage] = useState<PendingMessage | null>(
    null,
  );
  const [sendError, setSendError] = useState(false);
  const [missingVariables, setMissingVariables] = useState<string[] | null>(
    null,
  );
  const {
    visibleText: streamedContent,
    rawTextRef: streamedContentRef,
    append: appendStreamContent,
    complete: completeStreamContent,
    reset: resetStreamContent,
  } = useSmoothStreamingText();
  const [streamInterrupted, setStreamInterrupted] = useState(false);
  const [failedPartial, setFailedPartial] = useState<PendingMessage | null>(
    null,
  );
  const [traceRunId, setTraceRunId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const streamControllerRef = useRef<AbortController | null>(null);
  const shouldAutoScrollRef = useRef(true);
  const selectedSessionId =
    sessionOverride === undefined
      ? (sessionsQuery.data?.[0]?.id ?? null)
      : sessionOverride;
  const sessionQuery = useTestSession(
    testWorkspaceId,
    agentId,
    selectedSessionId,
  );
  const refetchSession = sessionQuery.refetch;
  const activeSession = sessionQuery.data;
  const toolsChanged = Boolean(
    activeSession &&
    toolsQuery.data &&
    toolConfigurationKey(activeSession.tool_configuration) !==
      toolConfigurationKey(toolsQuery.data.tools),
  );
  const sessionSummary = sessionsQuery.data?.find(
    (item) => item.id === selectedSessionId,
  );
  const selectedVersionId =
    activeSession?.prompt_version_id ??
    sessionSummary?.prompt_version_id ??
    draftVersionId ??
    versionsQuery.data?.[0]?.id ??
    "";
  const selectedConfiguration: ModelConfiguration = activeSession
    ? {
        modelId: activeSession.model_id,
        parameters: activeSession.model_parameters,
      }
    : sessionSummary
      ? {
          modelId: sessionSummary.model_id,
          parameters: sessionSummary.model_parameters,
        }
      : (draftModelConfiguration ?? {
          modelId: defaultModelId,
          parameters: defaultModelParameters,
        });
  const selectedModelId = selectedConfiguration.modelId;
  const createSession = useCreateTestSession(testWorkspaceId, agentId);
  const sendMessage = useSendTestMessage(testWorkspaceId, agentId);
  const busy = createSession.isPending || sendMessage.isPending;
  const hasRunningRun =
    activeSession?.runs.some((run) => run.status === "running") ?? false;
  const canSend =
    canManage &&
    !busy &&
    !hasRunningRun &&
    Boolean(selectedVersionId && selectedModelId) &&
    modelsQuery.data?.configured === true &&
    !sessionsQuery.isError &&
    (!selectedSessionId || !sessionQuery.isPending) &&
    !sessionQuery.isError &&
    !versionsQuery.isError;
  const messages = activeSession?.messages ?? [];
  const pendingRunId = messages.find(
    (message) => message.client_message_id === pendingMessage?.clientId,
  )?.run_id;

  const {
    chatWidth,
    maximumWidth,
    isResizing,
    panelRef,
    handlePointerDown,
    handlePointerMove,
    finishDrag,
    handleKeyDown,
    resetWidth,
  } = useResizableAgentChat();

  const finishCompletedMessage = useCallback(
    (clientId: string, content?: string) => {
      completeStreamContent(content, () => {
        resetStreamContent();
        setPendingMessage((current) =>
          current?.clientId === clientId ? null : current,
        );
        setDraft("");
        setStreamInterrupted(false);
      });
    },
    [completeStreamContent, resetStreamContent],
  );

  const finishFailedMessage = useCallback(
    (clientId: string) => {
      if (streamedContentRef.current) {
        setFailedPartial({
          clientId,
          content: streamedContentRef.current,
        });
      }
      resetStreamContent();
      setPendingMessage((current) =>
        current?.clientId === clientId ? null : current,
      );
      setDraft("");
      setStreamInterrupted(false);
    },
    [resetStreamContent, streamedContentRef],
  );

  useLayoutEffect(() => {
    const scrollArea = scrollRef.current;
    if (shouldAutoScrollRef.current && scrollArea) {
      scrollArea.scrollTop = scrollArea.scrollHeight;
    }
  }, [
    chatWidth,
    selectedSessionId,
    messages.length,
    pendingMessage,
    streamedContent,
  ]);

  useEffect(
    () => () => {
      streamControllerRef.current?.abort();
    },
    [agentId, testWorkspaceId],
  );

  useEffect(() => {
    if (!pendingMessage || sendError || !selectedSessionId || busy) return;
    let canceled = false;
    const interval = window.setInterval(() => {
      void refetchSession().then((result) => {
        if (canceled) return;
        const user = result.data?.messages.find(
          (message) => message.client_message_id === pendingMessage.clientId,
        );
        const run = result.data?.runs.find((item) => item.id === user?.run_id);
        if (run?.status === "completed") {
          const assistant = result.data?.messages.find(
            (message) =>
              message.role === "assistant" && message.run_id === run.id,
          );
          finishCompletedMessage(pendingMessage.clientId, assistant?.content);
        } else if (run?.status === "failed") {
          finishFailedMessage(pendingMessage.clientId);
        }
      });
    }, 2500);
    return () => {
      canceled = true;
      window.clearInterval(interval);
    };
  }, [
    busy,
    pendingMessage,
    selectedSessionId,
    sendError,
    refetchSession,
    finishCompletedMessage,
    finishFailedMessage,
  ]);

  useEffect(() => {
    if (!selectedSessionId || !hasRunningRun || pendingMessage) return;
    const interval = window.setInterval(() => void refetchSession(), 2500);
    return () => window.clearInterval(interval);
  }, [hasRunningRun, pendingMessage, selectedSessionId, refetchSession]);

  function clearSendState() {
    setPendingMessage(null);
    setSendError(false);
    setMissingVariables(null);
    setDraft("");
    resetStreamContent();
    setStreamInterrupted(false);
    setFailedPartial(null);
    shouldAutoScrollRef.current = true;
  }

  function startNewSession() {
    setDraftVersionId(selectedVersionId || null);
    setDraftModelConfiguration({
      modelId: defaultModelId,
      parameters: defaultModelParameters,
    });
    setSessionOverride(null);
    clearSendState();
  }

  function selectHistory(value: string) {
    if (value === NEW_SESSION) {
      startNewSession();
      return;
    }
    setSessionOverride(value);
    clearSendState();
  }

  function changeVersion(value: string) {
    if (value === selectedVersionId) return;
    setDraftVersionId(value);
    setDraftModelConfiguration(selectedConfiguration);
    setSessionOverride(null);
    clearSendState();
  }

  function changeModel(value: ModelConfiguration) {
    setDraftVersionId(selectedVersionId);
    setDraftModelConfiguration(value);
    setSessionOverride(null);
    clearSendState();
  }

  async function submit(message: PendingMessage) {
    if (!canManage || busy || (!canSend && !pendingMessage)) return;
    if (pendingMessage?.clientId !== message.clientId) {
      resetStreamContent();
      setFailedPartial(null);
    }
    shouldAutoScrollRef.current = true;
    setPendingMessage(message);
    setSendError(false);
    setMissingVariables(null);
    setStreamInterrupted(false);
    const controller = new AbortController();
    streamControllerRef.current = controller;
    let sessionId = selectedSessionId;
    try {
      if (!sessionId) {
        const session = await createSession.mutateAsync({
          promptVersionId: selectedVersionId,
          modelId: selectedModelId,
          parameters: selectedConfiguration.parameters,
        });
        sessionId = session.id;
        setSessionOverride(session.id);
      }
      const result = await sendMessage.mutateAsync({
        sessionId,
        signal: controller.signal,
        onDelta: appendStreamContent,
        message: {
          content: message.content,
          client_message_id: message.clientId,
        },
      });
      if (result.run.status === "completed") {
        finishCompletedMessage(
          message.clientId,
          result.assistant_message?.content,
        );
      } else if (result.run.status === "failed") {
        finishFailedMessage(message.clientId);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      const detail: unknown = isAxiosError(error)
        ? error.response?.data?.detail
        : null;
      if (
        detail &&
        typeof detail === "object" &&
        "code" in detail &&
        detail.code === "missing_prompt_variables" &&
        "names" in detail &&
        Array.isArray(detail.names)
      ) {
        setMissingVariables(
          detail.names.filter(
            (name): name is string => typeof name === "string",
          ),
        );
        setPendingMessage(null);
        return;
      }
      if (sessionId) {
        try {
          const activeSessionId = sessionId;
          const refreshed = await queryClient.fetchQuery({
            queryKey: testSessionQueryKey(
              testWorkspaceId,
              agentId,
              activeSessionId,
            ),
            queryFn: () => getTestSession(agentId, activeSessionId),
            staleTime: 0,
          });
          const user = refreshed.messages.find(
            (item) => item.client_message_id === message.clientId,
          );
          const run = refreshed.runs.find((item) => item.id === user?.run_id);
          if (run?.status === "completed") {
            const assistant = refreshed.messages.find(
              (item) => item.role === "assistant" && item.run_id === run.id,
            );
            finishCompletedMessage(message.clientId, assistant?.content);
            return;
          }
          if (run?.status === "failed") {
            finishFailedMessage(message.clientId);
            return;
          }
          if (run?.status === "running") {
            setStreamInterrupted(true);
            return;
          }
        } catch {
          // The same ID remains safe to retry after an uncertain response.
        }
      }
      setSendError(true);
    } finally {
      if (streamControllerRef.current === controller) {
        streamControllerRef.current = null;
      }
    }
  }

  function sendDraft() {
    const content = draft.trim();
    if (!content || !canSend || pendingMessage) return;
    void submit({ content, clientId: crypto.randomUUID() });
  }

  const historyOptions = [
    { value: NEW_SESSION, label: t("chat.newSessionOption") },
    ...(sessionsQuery.data ?? []).map((session) => ({
      value: session.id,
      label: t("chat.sessionOption", {
        date: new Intl.DateTimeFormat(i18n.language, {
          day: "2-digit",
          month: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(session.created_at)),
      }),
    })),
  ];
  const versionOptions = (versionsQuery.data ?? []).map((version) => ({
    value: version.id,
    label: t("detail.promptVersions.version", {
      number: version.version_number,
    }),
  }));
  return (
    <aside
      aria-label={t("chat.forAgent", { name: agentName })}
      className="relative flex min-h-[520px] min-w-0 flex-col border-t border-line bg-surface lg:h-full lg:min-h-0 lg:w-[var(--agent-chat-width)] lg:min-w-[320px] lg:max-w-[min(720px,calc(100%_-_460px))] lg:shrink-0 lg:border-t-0 lg:border-l"
      id="agent-chat-panel"
      ref={panelRef}
      style={{ "--agent-chat-width": `${chatWidth}px` } as CSSProperties}
    >
      <span className="sr-only" id="agent-chat-resize-help">
        {t("chat.resizeHelp")}
      </span>
      <div
        aria-controls="agent-chat-panel"
        aria-describedby="agent-chat-resize-help"
        aria-label={t("chat.resizeLabel")}
        aria-orientation="vertical"
        aria-valuemax={Math.round(maximumWidth)}
        aria-valuemin={MIN_CHAT_WIDTH}
        aria-valuenow={Math.round(chatWidth)}
        aria-valuetext={t("chat.resizeValue", { width: Math.round(chatWidth) })}
        className="group absolute inset-y-0 -left-2 z-30 hidden w-4 cursor-col-resize touch-none outline-none lg:block"
        onDoubleClick={resetWidth}
        onKeyDown={handleKeyDown}
        onLostPointerCapture={finishDrag}
        onPointerCancel={finishDrag}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        role="separator"
        tabIndex={0}
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 h-20 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-fill shadow-sm transition-opacity",
            isResizing
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
          )}
        />
      </div>
      <div className="flex h-20 shrink-0 items-center border-b border-line px-4">
        <h2 className="text-sm font-semibold text-ink">{t("chat.title")}</h2>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-3 sm:p-4">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-page">
          <div className="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line bg-surface px-4 py-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-medium text-brand">
              {agentName.trim().charAt(0).toLocaleUpperCase() || "A"}
            </span>
            <span className="min-w-20 flex-1 truncate text-sm font-medium text-ink">
              {agentName}
            </span>
            {canManage && (
              <div className="ml-auto flex min-w-[160px] flex-[1_1_220px] items-center gap-2 sm:max-w-[380px]">
                <Select
                  ariaLabel={t("chat.historyLabel")}
                  className="min-h-9 min-w-0 flex-1 gap-1 [&>span:first-child]:truncate"
                  disabled={sessionsQuery.isPending || busy}
                  onValueChange={selectHistory}
                  options={historyOptions}
                  value={selectedSessionId ?? NEW_SESSION}
                />
                <Button
                  aria-label={t("chat.newSession")}
                  className="size-9 shrink-0 rounded-lg p-0"
                  disabled={busy}
                  onClick={startNewSession}
                  title={t("chat.newSession")}
                  variant="outline"
                >
                  <Plus aria-hidden="true" className="size-4" />
                </Button>
              </div>
            )}
          </div>
          {canManage && (
            <div className="shrink-0 border-b border-line bg-surface px-3 py-3 sm:px-4">
              <div className="flex flex-wrap gap-2">
                <label className="min-w-0 flex-[1_1_180px] text-xs text-muted">
                  {t("chat.promptVersionLabel")}
                  <Select
                    ariaLabel={t("chat.promptVersionLabel")}
                    className="mt-1 min-h-9 w-full min-w-0 gap-1 [&>span:first-child]:truncate"
                    disabled={versionsQuery.isPending || busy}
                    onValueChange={changeVersion}
                    options={versionOptions}
                    value={selectedVersionId}
                  />
                </label>
                <div className="min-w-0 flex-[1_1_180px] text-xs text-muted">
                  {t("chat.modelLabel")}
                  <ModelConfigurationPopover
                    className="mt-1 min-h-9 w-full min-w-0 gap-1"
                    disabled={modelsQuery.isPending || busy}
                    models={modelsQuery.data?.models ?? []}
                    onApply={changeModel}
                    scope="test"
                    value={selectedConfiguration}
                  />
                </div>
              </div>
              {hasUnsavedPrompt && (
                <p
                  className="mt-1.5 text-xs leading-4 text-warning-ink"
                  role="status"
                >
                  {t("chat.unsavedPromptNotice")}
                </p>
              )}
              {toolsChanged && (
                <div
                  className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-muted-strong"
                  role="status"
                >
                  <p>{t("chat.toolsChanged")}</p>
                  <button
                    className="cursor-pointer font-medium text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={busy}
                    onClick={startNewSession}
                    type="button"
                  >
                    {t("chat.newSession")}
                  </button>
                </div>
              )}
            </div>
          )}

          <div
            className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain bg-page px-3 py-4"
            onScroll={(event) => {
              const element = event.currentTarget;
              shouldAutoScrollRef.current =
                element.scrollHeight -
                  element.scrollTop -
                  element.clientHeight <
                80;
            }}
            ref={scrollRef}
          >
            {!canManage ? (
              <p className="m-auto max-w-64 text-center text-sm text-muted">
                {t("chat.readOnly")}
              </p>
            ) : sessionsQuery.isPending ||
              (selectedSessionId && sessionQuery.isPending) ? (
              <p className="m-auto text-center text-sm text-muted">
                {t("chat.loading")}
              </p>
            ) : sessionsQuery.isError || sessionQuery.isError ? (
              <div
                className="m-auto text-center text-sm text-danger"
                role="alert"
              >
                <p>{t("chat.loadError")}</p>
                <Button
                  className="mt-3"
                  onClick={() =>
                    void (sessionsQuery.isError
                      ? sessionsQuery.refetch()
                      : sessionQuery.refetch())
                  }
                  size="sm"
                  variant="outline"
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                  {t("chat.retry")}
                </Button>
              </div>
            ) : messages.length === 0 && !pendingMessage ? (
              <div className="m-auto flex flex-col items-center px-3 py-6 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <MessageSquareText aria-hidden="true" className="size-6" />
                </span>
                <p className="mt-4 text-sm font-semibold text-ink">
                  {t("chat.emptyTitle")}
                </p>
                <p className="mt-1 max-w-64 text-xs leading-5 text-muted">
                  {t("chat.emptyDescription")}
                </p>
              </div>
            ) : (
              <div className="mt-auto space-y-3">
                {messages.map((message: TestMessageRead) => {
                  if (
                    pendingMessage &&
                    message.role === "assistant" &&
                    message.run_id === pendingRunId
                  ) {
                    return null;
                  }
                  const run = activeSession?.runs.find(
                    (item) => item.id === message.run_id,
                  );
                  return (
                    <div
                      className={cn(
                        "flex flex-col",
                        message.role === "user" ? "items-end" : "items-start",
                      )}
                      key={message.id}
                    >
                      <p
                        className={cn(
                          "max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-5 whitespace-pre-wrap break-words",
                          message.role === "user"
                            ? "rounded-br-md bg-brand-fill text-on-brand"
                            : "rounded-bl-md border border-line bg-surface text-ink",
                        )}
                      >
                        {message.content}
                      </p>
                      {message.role === "user" && (
                        <div className="mt-1 max-w-[92%] text-xs">
                          {run?.status === "failed" && (
                            <p
                              className="mb-1 rounded-lg bg-danger-soft px-2 py-1 text-danger"
                              role="alert"
                            >
                              {t(testRunErrorKey(run.error_code))}
                            </p>
                          )}
                          <button
                            className="cursor-pointer text-muted underline-offset-2 hover:text-brand hover:underline"
                            onClick={() => setTraceRunId(message.run_id)}
                            type="button"
                          >
                            {t("chat.runDetails")}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
                {hasRunningRun && !pendingMessage && (
                  <p className="agent-chat-thinking flex min-h-9 items-center px-3 text-sm text-muted">
                    {t("chat.thinking")}
                  </p>
                )}
                {pendingMessage &&
                  !messages.some(
                    (message) =>
                      message.client_message_id === pendingMessage.clientId,
                  ) && (
                    <div className="flex justify-end">
                      <p className="max-w-[92%] rounded-2xl rounded-br-md bg-brand-fill px-3 py-2 text-sm leading-5 whitespace-pre-wrap break-words text-on-brand">
                        {pendingMessage.content}
                      </p>
                    </div>
                  )}
                {pendingMessage && !sendError && (
                  <div className="flex flex-col items-start gap-1">
                    {streamedContent ? (
                      <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2 text-sm leading-5 whitespace-pre-wrap break-words text-ink">
                        {streamedContent}
                      </div>
                    ) : (
                      <p className="agent-chat-thinking flex min-h-9 items-center px-3 text-sm text-muted">
                        {t("chat.thinking")}
                      </p>
                    )}
                    {streamInterrupted && (
                      <div className="max-w-[92%] text-xs leading-4 text-warning-ink">
                        <span>{t("chat.streamInterrupted")}</span>{" "}
                        <button
                          className="cursor-pointer font-medium underline-offset-2 hover:underline"
                          disabled={busy}
                          onClick={() => void submit(pendingMessage)}
                          type="button"
                        >
                          {t("chat.reconnect")}
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {failedPartial && (
                  <div className="flex flex-col items-start gap-1">
                    <p className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2 text-sm leading-5 whitespace-pre-wrap break-words text-ink">
                      {failedPartial.content}
                    </p>
                    <p className="max-w-[92%] text-xs leading-4 text-warning-ink">
                      {t("chat.partialReply")}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <span className="sr-only" role="status">
            {pendingMessage && !sendError
              ? streamedContent
                ? t("chat.streaming")
                : t("chat.thinking")
              : ""}
          </span>

          {canManage && (
            <div className="shrink-0 border-t border-line bg-surface p-3">
              {missingVariables && (
                <p className="mb-2 text-xs leading-5 text-danger" role="alert">
                  {t("variables.missing", {
                    names: missingVariables.join(", "),
                  })}
                </p>
              )}
              {modelsQuery.isError && (
                <div
                  className="mb-2 flex flex-wrap items-center gap-2 text-xs text-danger"
                  role="alert"
                >
                  <span>{t("chat.modelsError")}</span>
                  <button
                    className="cursor-pointer underline-offset-2 hover:underline"
                    onClick={() => void modelsQuery.refetch()}
                    type="button"
                  >
                    {t("chat.retry")}
                  </button>
                </div>
              )}
              {versionsQuery.isError && (
                <div
                  className="mb-2 flex flex-wrap items-center gap-2 text-xs text-danger"
                  role="alert"
                >
                  <span>{t("chat.versionsError")}</span>
                  <button
                    className="cursor-pointer underline-offset-2 hover:underline"
                    onClick={() => void versionsQuery.refetch()}
                    type="button"
                  >
                    {t("chat.retry")}
                  </button>
                </div>
              )}
              {modelsQuery.data && !modelsQuery.data.configured && (
                <p className="mb-2 text-xs text-danger" role="alert">
                  {t("chat.providerNotConfigured")}
                </p>
              )}
              {modelsQuery.data?.models.length === 0 && (
                <p className="mb-2 text-xs text-muted">{t("chat.noModels")}</p>
              )}
              {versionsQuery.data?.length === 0 && (
                <p className="mb-2 text-xs text-muted">
                  {t("chat.noVersions")}
                </p>
              )}
              {sendError && pendingMessage && (
                <div
                  className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-danger"
                  role="alert"
                >
                  <span>{t("chat.sendError")}</span>
                  <button
                    className="cursor-pointer font-medium underline-offset-2 hover:underline"
                    disabled={busy}
                    onClick={() => void submit(pendingMessage)}
                    type="button"
                  >
                    {t("chat.retry")}
                  </button>
                </div>
              )}
              <div className="flex min-w-0 items-end gap-2 rounded-xl bg-subtle px-3 py-2 focus-within:ring-2 focus-within:ring-brand/25">
                <textarea
                  aria-label={t("chat.inputPlaceholder")}
                  className="max-h-32 min-h-8 min-w-0 flex-1 resize-none bg-transparent py-1 text-sm text-ink outline-none placeholder:text-muted/70 disabled:cursor-not-allowed"
                  disabled={
                    !selectedVersionId ||
                    !selectedModelId ||
                    modelsQuery.data?.configured === false ||
                    Boolean(pendingMessage)
                  }
                  maxLength={10000}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey &&
                      !event.nativeEvent.isComposing
                    ) {
                      event.preventDefault();
                      sendDraft();
                    }
                  }}
                  placeholder={t("chat.inputPlaceholder")}
                  rows={1}
                  value={draft}
                />
                <button
                  aria-label={t("chat.send")}
                  className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-fill text-on-brand transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={
                    !canSend || !draft.trim() || Boolean(pendingMessage)
                  }
                  onClick={sendDraft}
                  type="button"
                >
                  <SendHorizontal aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {traceRunId && (
        <AgentTestRunDialog
          agentId={agentId}
          onClose={() => setTraceRunId(null)}
          runId={traceRunId}
          workspaceId={testWorkspaceId}
        />
      )}
    </aside>
  );
}
