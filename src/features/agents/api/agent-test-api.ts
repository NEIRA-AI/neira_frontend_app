import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";
import { fetchRealtimeStream } from "@/shared/api/realtime-stream";

export type TestModelCatalog = components["schemas"]["TestModelCatalog"];
export type TestSessionSummary = components["schemas"]["TestSessionSummary"];
export type TestSessionRead = components["schemas"]["TestSessionRead"];
export type TestMessageRead = components["schemas"]["TestMessageRead"];
export type TestMessageCreate = components["schemas"]["TestMessageCreate"];
export type TestMessageResponse = components["schemas"]["TestMessageResponse"];
export type AgentRunRead = components["schemas"]["AgentRunRead"];
export type TestSessionCreate = components["schemas"]["TestSessionCreate"];
export type TestSessionRename = components["schemas"]["TestSessionRename"];
export type TestSessionConfigurationUpdate =
  components["schemas"]["TestSessionConfigurationUpdate"];
export type TestConfigurationEventRead =
  components["schemas"]["TestConfigurationEventRead"];

export class TestMessageStreamError extends Error {
  readonly status?: number;
  readonly code?: string;

  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const agentPath = (agentId: string) => `/agents/${encodeURIComponent(agentId)}`;

export const testModelsQueryKey = (workspaceId: string) =>
  ["private", "agents", workspaceId, "test-models"] as const;

export const testSessionsQueryKey = (workspaceId: string, agentId: string) =>
  ["private", "agents", workspaceId, agentId, "test-sessions"] as const;

export const testSessionQueryKey = (
  workspaceId: string,
  agentId: string,
  sessionId: string,
) => [...testSessionsQueryKey(workspaceId, agentId), sessionId] as const;

export const testRunQueryKey = (
  workspaceId: string,
  agentId: string,
  runId: string,
) => ["private", "agents", workspaceId, agentId, "test-runs", runId] as const;

export async function getTestModels(): Promise<TestModelCatalog> {
  const { data } = await api.get<TestModelCatalog>("/agents/test-models", {
    workspace: true,
  });
  return data;
}

export async function listTestSessions(
  agentId: string,
  offset = 0,
): Promise<TestSessionSummary[]> {
  const { data } = await api.get<TestSessionSummary[]>(
    `${agentPath(agentId)}/test-sessions`,
    { workspace: true, params: { limit: 50, offset } },
  );
  return data;
}

export async function createTestSession(
  agentId: string,
  input: TestSessionCreate,
): Promise<TestSessionRead> {
  const { data } = await api.post<TestSessionRead>(
    `${agentPath(agentId)}/test-sessions`,
    input,
    { workspace: true },
  );
  return data;
}

export async function renameTestSession(
  agentId: string,
  sessionId: string,
  input: TestSessionRename,
): Promise<TestSessionRead> {
  const { data } = await api.patch<TestSessionRead>(
    `${agentPath(agentId)}/test-sessions/${encodeURIComponent(sessionId)}`,
    input,
    { workspace: true },
  );
  return data;
}

export async function deleteTestSession(
  agentId: string,
  sessionId: string,
  expectedRevision: number,
): Promise<void> {
  await api.delete(
    `${agentPath(agentId)}/test-sessions/${encodeURIComponent(sessionId)}`,
    { workspace: true, params: { expected_revision: expectedRevision } },
  );
}

export async function updateTestConfiguration(
  agentId: string,
  sessionId: string,
  input: TestSessionConfigurationUpdate,
): Promise<TestSessionRead> {
  const { data } = await api.patch<TestSessionRead>(
    `${agentPath(agentId)}/test-sessions/${encodeURIComponent(sessionId)}/configuration`,
    input,
    { workspace: true },
  );
  return data;
}

export async function getTestSession(
  agentId: string,
  sessionId: string,
): Promise<TestSessionRead> {
  const { data } = await api.get<TestSessionRead>(
    `${agentPath(agentId)}/test-sessions/${encodeURIComponent(sessionId)}`,
    { workspace: true },
  );
  return data;
}

export async function sendTestMessage(
  agentId: string,
  sessionId: string,
  input: TestMessageCreate,
): Promise<TestMessageResponse> {
  const { data } = await api.post<TestMessageResponse>(
    `${agentPath(agentId)}/test-sessions/${encodeURIComponent(sessionId)}/messages`,
    input,
    { workspace: true, timeout: 120_000 },
  );
  return data;
}

type TestStreamCallbacks = {
  onStarted: (response: TestMessageResponse) => void;
  onDelta: (content: string) => void;
};

function parseStreamResponse(value: unknown): TestMessageResponse {
  if (
    !value ||
    typeof value !== "object" ||
    !("user_message" in value) ||
    !("run" in value) ||
    !value.run ||
    typeof value.run !== "object" ||
    !("id" in value.run) ||
    typeof value.run.id !== "string"
  ) {
    throw new TestMessageStreamError("Invalid test chat stream response");
  }
  return value as TestMessageResponse;
}

export async function queueTestMessage(
  agentId: string,
  sessionId: string,
  input: TestMessageCreate,
): Promise<TestMessageResponse> {
  const { data } = await api.post<TestMessageResponse>(
    `${agentPath(agentId)}/test-sessions/${encodeURIComponent(sessionId)}/messages/queued`,
    input,
    { workspace: true },
  );
  return data;
}

export async function observeTestRun(
  agentId: string,
  runId: string,
  workspaceId: string,
  signal: AbortSignal,
  callbacks: TestStreamCallbacks,
): Promise<TestMessageResponse> {
  const response = await fetchRealtimeStream(
    `/api/v1${agentPath(agentId)}/test-runs/${encodeURIComponent(runId)}/stream`,
    { method: "GET", headers: { Accept: "text/event-stream" }, signal },
    workspaceId,
  );
  if (!response.ok) {
    const data: unknown = await response.json().catch(() => null);
    const detail =
      data && typeof data === "object" && "detail" in data ? data.detail : null;
    const code =
      detail &&
      typeof detail === "object" &&
      "code" in detail &&
      typeof detail.code === "string"
        ? detail.code
        : undefined;
    throw new TestMessageStreamError(
      `Test chat stream returned ${response.status}`,
      response.status,
      code,
    );
  }
  if (!response.body) {
    throw new TestMessageStreamError("Test chat stream has no body");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      buffer = buffer.replace(/\r\n/g, "\n");
      let boundary = buffer.indexOf("\n\n");
      while (boundary !== -1) {
        const block = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);
        let event = "";
        const data: string[] = [];
        for (const line of block.split("\n")) {
          if (line.startsWith("event:")) event = line.slice(6).trim();
          if (line.startsWith("data:")) data.push(line.slice(5).trimStart());
        }
        if (event && data.length) {
          const payload: unknown = JSON.parse(data.join("\n"));
          if (event === "started" || event === "state") {
            callbacks.onStarted(parseStreamResponse(payload));
          } else if (event === "delta") {
            if (
              payload &&
              typeof payload === "object" &&
              "content" in payload &&
              typeof payload.content === "string"
            ) {
              callbacks.onDelta(payload.content);
            }
          } else if (event === "completed" || event === "failed") {
            return parseStreamResponse(payload);
          }
        }
        boundary = buffer.indexOf("\n\n");
      }
      if (done) break;
    }
  } finally {
    reader.releaseLock();
  }
  throw new TestMessageStreamError("Test chat stream ended without a result");
}

export async function getTestRun(
  agentId: string,
  runId: string,
): Promise<AgentRunRead> {
  const { data } = await api.get<AgentRunRead>(
    `${agentPath(agentId)}/test-runs/${encodeURIComponent(runId)}`,
    { workspace: true },
  );
  return data;
}
