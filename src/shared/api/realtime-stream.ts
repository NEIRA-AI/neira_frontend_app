import {
  getAccessSession,
  refreshAccessToken,
  SessionRejectedError,
} from "./auth-interceptors";
import { parseRealtimeState, type RealtimeState } from "../realtime/types";

export const realtimeStreamUrl = "/api/v1/events/stream";
const realtimeStateUrl = "/api/v1/events/state";

export class RealtimeStreamSessionEnded extends Error {}

function requestWithToken(
  input: RequestInfo | URL,
  init: RequestInit,
  token: string,
  workspaceId: string | null,
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (workspaceId) headers.set("X-Neira-Workspace-Id", workspaceId);
  return fetch(input, { ...init, headers, cache: "no-store" });
}

export async function fetchRealtimeStream(
  input: RequestInfo | URL,
  init: RequestInit = {},
  workspaceId: string | null,
): Promise<Response> {
  const session = getAccessSession();
  if (!session) throw new RealtimeStreamSessionEnded();
  const { epoch, token } = session;

  function getCurrentToken() {
    if (init.signal?.aborted) throw new DOMException("Aborted", "AbortError");
    const currentSession = getAccessSession();
    if (!currentSession) throw new RealtimeStreamSessionEnded();
    if (currentSession.epoch !== epoch) {
      throw new Error("Session changed during realtime request");
    }
    return currentSession.token;
  }

  function acceptResponse(response: Response) {
    try {
      getCurrentToken();
    } catch (error) {
      void response.body?.cancel().catch(() => undefined);
      throw error;
    }
    return response;
  }

  const response = acceptResponse(
    await requestWithToken(input, init, token, workspaceId),
  );
  if (response.status !== 401) return response;

  if (getCurrentToken() === token) {
    try {
      await refreshAccessToken();
    } catch (error) {
      if (error instanceof SessionRejectedError) {
        throw new RealtimeStreamSessionEnded(undefined, { cause: error });
      }
      throw error;
    }
  }

  return acceptResponse(
    await requestWithToken(input, init, getCurrentToken(), workspaceId),
  );
}

export async function getRealtimeState(
  workspaceId: string | null,
  signal: AbortSignal,
): Promise<RealtimeState> {
  const response = await fetchRealtimeStream(
    realtimeStateUrl,
    { headers: { accept: "application/json" }, signal },
    workspaceId,
  );
  if (!response.ok) throw new Error("Realtime state is unavailable");
  const state = parseRealtimeState(await response.json());
  if (!state) throw new Error("Invalid realtime state");
  return state;
}
