import { z } from "zod";

import { ROUTES } from "@/shared/config/routes";

import type { HhOAuthStarted } from "../api/channels-api";

const storageKey = "neira.channels.hh.oauth";
const lifetime = 10 * 60_000;
const attemptSchema = z.object({
  state: z.string().min(1),
  userId: z.string().min(1),
  workspaceId: z.string().min(1),
  channelId: z
    .string()
    .regex(/^[\w-]+$/)
    .optional(),
  expiresAt: z.number(),
});

type Attempt = z.infer<typeof attemptSchema>;
export type HhOAuthScope = Pick<Attempt, "userId" | "workspaceId">;

export function redirectToHh(
  { authorization_url, state }: HhOAuthStarted,
  scope: HhOAuthScope,
  channelId?: string,
) {
  let url: URL;
  try {
    url = new URL(authorization_url);
  } catch {
    return "hhOAuthFailed" as const;
  }
  const redirect = url.searchParams.getAll("redirect_uri");
  if (
    url.origin !== "https://hh.ru" ||
    url.pathname !== "/oauth/authorize" ||
    url.username ||
    url.password ||
    url.hash ||
    !state ||
    url.searchParams.getAll("state").length !== 1 ||
    url.searchParams.get("state") !== state ||
    redirect.length > 1 ||
    (redirect.length === 1 &&
      redirect[0] !== location.origin + ROUTES.HH_OAUTH_CALLBACK)
  ) {
    return "hhOAuthFailed" as const;
  }
  const attempt: Attempt = {
    ...scope,
    state,
    channelId,
    expiresAt: Date.now() + lifetime,
  };
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(attempt));
  } catch {
    return "hhOAuthStorage" as const;
  }
  location.assign(url.href);
}

function readAttempt(query: URLSearchParams) {
  try {
    const saved = attemptSchema.safeParse(
      JSON.parse(sessionStorage.getItem(storageKey) ?? "null"),
    );
    if (!saved.success || saved.data.expiresAt <= Date.now()) {
      sessionStorage.removeItem(storageKey);
      return { error: "hhOAuthExpired" } as const;
    }
    // A stale return (e.g. via Back) must not cancel a newer attempt in this tab.
    if (
      query.getAll("state").length !== 1 ||
      query.get("state") !== saved.data.state
    ) {
      return { error: "hhOAuthExpired" } as const;
    }
    sessionStorage.removeItem(storageKey);
    const code = query.get("code");
    if (query.has("error") || !code || query.getAll("code").length !== 1) {
      return {
        attempt: saved.data,
        error:
          query.get("error") === "access_denied"
            ? "hhOAuthDenied"
            : "hhOAuthFailed",
      } as const;
    }
    return { attempt: saved.data, code, error: null } as const;
  } catch {
    return { error: "hhOAuthStorage" } as const;
  }
}

// Only the active document holds the code, until the protected route consumes
// it. Never put it in router state, a query key, mutation variables or storage.
let pending: ReturnType<typeof readAttempt> | null = null;

export function captureHhOAuthCallback() {
  if (
    location.pathname.toLowerCase().replace(/\/+$/, "") !==
    ROUTES.HH_OAUTH_CALLBACK
  )
    return;
  const query = new URLSearchParams(location.search);
  history.replaceState(null, "", ROUTES.HH_OAUTH_CALLBACK);
  pending = readAttempt(query);
  const discard = () => {
    pending = null;
  };
  window.addEventListener("pagehide", discard, { once: true });
  window.setTimeout(discard, lifetime);
}

export function takeHhOAuthCallback({ userId, workspaceId }: HhOAuthScope) {
  const result = pending;
  pending = null;
  if (!result?.attempt || result.attempt.expiresAt <= Date.now()) {
    return {
      channelId: undefined,
      error: result?.error ?? "hhOAuthExpired",
    } as const;
  }
  const { attempt } = result;
  if (attempt.userId !== userId || attempt.workspaceId !== workspaceId) {
    return { channelId: undefined, error: "hhOAuthContextChanged" } as const;
  }
  if (result.error) {
    return { channelId: attempt.channelId, error: result.error } as const;
  }
  return {
    channelId: attempt.channelId,
    input: { state: attempt.state, code: result.code },
  } as const;
}
