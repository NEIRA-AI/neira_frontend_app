import { useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  authorizeAdminConsole,
  getAdminConsoleAccess,
  recordAdminConsoleActivity,
  type AdminConsoleAccess,
} from "../api/admin-console-api";
import { useAdminConsoleActivity } from "../hooks/use-admin-console-activity";

type UnlockError =
  "incorrectPassword" | "tooManyAttempts" | "denied" | "unlockError";

const accessQueryKey = (userId: string) =>
  ["private", "admin-console", "access", userId] as const;

function validExpiration({ unlocked, expires_at }: AdminConsoleAccess) {
  const expiresAt = expires_at ? Date.parse(expires_at) : NaN;
  return unlocked && expiresAt > Date.now() ? expiresAt : null;
}

function isAccessRejected(error: unknown) {
  if (!isAxiosError(error)) return false;
  return error.response?.status === 401 || error.response?.status === 403;
}

export function useAdminConsoleAccess(userId: string) {
  const queryClient = useQueryClient();
  const access = useQuery({
    queryKey: accessQueryKey(userId),
    queryFn: async ({ queryKey, signal }) => {
      const before = queryClient.getQueryData<number | null>(queryKey);
      const state = await getAdminConsoleAccess(signal);
      const reported = validExpiration(state);
      const current = queryClient.getQueryData<number | null>(queryKey);
      if (
        state.unlocked &&
        current != null &&
        current !== before &&
        current > Date.now()
      ) {
        // A successful activity report can arrive before an older status read.
        return reported === null ? current : Math.max(reported, current);
      }
      return reported;
    },
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: true,
  });
  const { refetch } = access;
  const accessRejected = isAccessRejected(access.error);
  const expiresAt = accessRejected ? null : (access.data ?? null);
  const [busy, setBusy] = useState(false);
  const [unlockError, setUnlockError] = useState<UnlockError | null>(null);
  const request = useRef<AbortController | null>(null);
  const lock = useCallback(() => {
    void queryClient.resetQueries({
      queryKey: accessQueryKey(userId),
      exact: true,
    });
  }, [queryClient, userId]);

  const recordActivity = useCallback(
    async (idleForMs: number, signal: AbortSignal) => {
      const key = accessQueryKey(userId);
      try {
        const renewedUntil = validExpiration(
          await recordAdminConsoleActivity(idleForMs, signal),
        );
        if (signal.aborted) return;
        if (renewedUntil === null) {
          lock();
          return;
        }

        // A delayed response must not reopen an expired or revoked console.
        const current = queryClient.getQueryState<number | null>(key);
        if (
          current?.data != null &&
          !isAccessRejected(current.error) &&
          current.data > Date.now() &&
          renewedUntil > current.data
        ) {
          queryClient.setQueryData(key, renewedUntil);
        }
      } catch (error) {
        if (!signal.aborted && isAccessRejected(error)) lock();
      }
    },
    [lock, queryClient, userId],
  );
  useAdminConsoleActivity(expiresAt !== null, recordActivity);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    if (expiresAt === null) return;

    const key = accessQueryKey(userId);
    const deadline = expiresAt;
    function expire() {
      if (queryClient.getQueryData<number | null>(key) !== deadline) return;
      queryClient.setQueryData(key, null);
      if (!document.hidden) void refetch();
    }
    function checkExpiration() {
      if (Date.now() >= deadline) expire();
    }

    const remaining = deadline - Date.now();
    const timeout = window.setTimeout(expire, Math.max(0, remaining));
    // Another tab can have extended the same server-side session.
    const recheckTimeout =
      remaining > 5_000
        ? window.setTimeout(() => {
            if (!document.hidden) void refetch();
          }, remaining - 5_000)
        : null;
    document.addEventListener("visibilitychange", checkExpiration);
    return () => {
      window.clearTimeout(timeout);
      if (recheckTimeout !== null) window.clearTimeout(recheckTimeout);
      document.removeEventListener("visibilitychange", checkExpiration);
    };
  }, [expiresAt, queryClient, refetch, userId]);

  async function unlock(password: string) {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setUnlockError(null);
    try {
      await authorizeAdminConsole(password, controller.signal);
      if (controller.signal.aborted) return;
      const { data } = await refetch({ throwOnError: true });
      if (controller.signal.aborted) return;
      if (data === null) setUnlockError("unlockError");
    } catch (error) {
      if (controller.signal.aborted) return;
      const status = isAxiosError(error) ? error.response?.status : null;
      if (status === 400) setUnlockError("incorrectPassword");
      else if (status === 403) setUnlockError("denied");
      else if (status === 429) setUnlockError("tooManyAttempts");
      else setUnlockError("unlockError");
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return {
    checking: access.isPending,
    accessError: access.isError,
    denied: unlockError === "denied" || accessRejected,
    unlocked: expiresAt !== null,
    busy,
    unlockError,
    unlock,
    lock,
    retry: () => void refetch(),
  };
}
