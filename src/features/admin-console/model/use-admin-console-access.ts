import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useEffect, useRef, useState } from "react";

import {
  authorizeAdminConsole,
  getAdminConsoleAccess,
} from "../api/admin-console-api";

type UnlockError =
  "incorrectPassword" | "tooManyAttempts" | "denied" | "unlockError";

export function useAdminConsoleAccess(userId: string) {
  const access = useQuery({
    queryKey: ["private", "admin-console", "access", userId],
    queryFn: ({ signal }) => getAdminConsoleAccess(signal),
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: true,
  });
  const [confirmedUntil, setConfirmedUntil] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [unlockError, setUnlockError] = useState<UnlockError | null>(null);
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    if (confirmedUntil === null) return;

    const expire = () => setConfirmedUntil(null);
    const timeout = window.setTimeout(
      expire,
      Math.max(0, confirmedUntil - Date.now()),
    );
    function checkExpiration() {
      if (confirmedUntil !== null && Date.now() >= confirmedUntil) expire();
    }

    document.addEventListener("visibilitychange", checkExpiration);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", checkExpiration);
    };
  }, [confirmedUntil]);

  async function unlock(password: string) {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setUnlockError(null);
    try {
      await authorizeAdminConsole(password, controller.signal);
      if (controller.signal.aborted) return;
      const { data } = await access.refetch({ throwOnError: true });
      if (controller.signal.aborted) return;
      const expiresAt =
        data?.unlocked === true && data.expires_at
          ? Date.parse(data.expires_at)
          : NaN;
      if (expiresAt > Date.now()) setConfirmedUntil(expiresAt);
      else setUnlockError("unlockError");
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
    denied:
      unlockError === "denied" ||
      (isAxiosError(access.error) && access.error.response?.status === 403),
    unlocked:
      confirmedUntil !== null &&
      access.isSuccess &&
      access.data.unlocked === true &&
      access.data.expires_at !== null &&
      Date.parse(access.data.expires_at) === confirmedUntil,
    busy,
    unlockError,
    unlock,
    retry: () => void access.refetch(),
  };
}
