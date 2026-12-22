import { useEffect } from "react";

const ACTIVITY_INTERVAL_MS = 30_000;
const MAX_ACTIVITY_AGE_MS = 60_000;
const activityEvents = ["click", "input", "keydown", "wheel"] as const;

export function useAdminConsoleActivity(
  enabled: boolean,
  recordActivity: (idleForMs: number, signal: AbortSignal) => Promise<void>,
) {
  useEffect(() => {
    if (!enabled) return;

    const request = new AbortController();
    let lastSentAt = -Infinity;
    let pendingAt: number | null = null;
    let timeout: number | null = null;

    function discardPending() {
      pendingAt = null;
      if (timeout !== null) window.clearTimeout(timeout);
      timeout = null;
    }

    function sendPending() {
      timeout = null;
      if (pendingAt === null) return;
      const idleForMs = Date.now() - pendingAt;
      pendingAt = null;
      if (idleForMs < 0 || idleForMs > MAX_ACTIVITY_AGE_MS) return;

      // The trailing report still describes the last foreground action.
      lastSentAt = performance.now();
      void recordActivity(idleForMs, request.signal);
    }

    function onActivity(event: Event) {
      if (!event.isTrusted || document.hidden) return;
      pendingAt = Date.now();
      if (timeout !== null) return;

      const remaining = lastSentAt + ACTIVITY_INTERVAL_MS - performance.now();
      if (remaining <= 0) sendPending();
      else timeout = window.setTimeout(sendPending, remaining);
    }

    for (const event of activityEvents) {
      window.addEventListener(event, onActivity, {
        capture: true,
        passive: true,
      });
    }
    return () => {
      for (const event of activityEvents) {
        window.removeEventListener(event, onActivity, true);
      }
      discardPending();
      request.abort();
    };
  }, [enabled, recordActivity]);
}
