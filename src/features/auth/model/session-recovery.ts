import { SessionRejectedError } from "@/shared/api/auth-interceptors";

import {
  recoverImpersonationExit,
  recoverImpersonationStart,
  refreshSession,
} from "../api/auth-api";

const SESSION_RECOVERY_KEY = "neira.sessionRecoveryRequired";
type ImpersonationTransition = "start" | "stop";
type BrowserStorage = "localStorage" | "sessionStorage";
const IMPERSONATION_RECOVERY_WINDOW = 2 * 60 * 1000;

function transitionKey(transition: ImpersonationTransition) {
  return `neira.impersonation.${transition}.pendingUntil`;
}

export function markSessionRecoveryRequired(): void {
  try {
    sessionStorage.setItem(SESSION_RECOVERY_KEY, "1");
  } catch {
    // Session storage can be unavailable in restrictive browser modes.
  }
}

export function clearSessionRecoveryRequired(): void {
  try {
    sessionStorage.removeItem(SESSION_RECOVERY_KEY);
  } catch {
    // Authentication still succeeds without browser storage.
  }
}

export function isSessionRecoveryRequired(): boolean {
  try {
    return sessionStorage.getItem(SESSION_RECOVERY_KEY) === "1";
  } catch {
    return false;
  }
}

export function markImpersonationTransitionPending(
  transition: ImpersonationTransition,
  storage: BrowserStorage = "localStorage",
): void {
  try {
    window[storage].setItem(
      transitionKey(transition),
      String(Date.now() + IMPERSONATION_RECOVERY_WINDOW),
    );
  } catch {
    // The usual exit still works when browser storage is unavailable.
  }
}

export function clearImpersonationTransitionPending(
  transition: ImpersonationTransition,
): void {
  for (const storage of ["sessionStorage", "localStorage"] as const) {
    try {
      window[storage].removeItem(transitionKey(transition));
    } catch {
      // The marker is optional and contains no credentials.
    }
  }
}

function isImpersonationTransitionPending(transition: ImpersonationTransition) {
  return (["sessionStorage", "localStorage"] as const).some((storage) => {
    try {
      return (
        Number(window[storage].getItem(transitionKey(transition))) > Date.now()
      );
    } catch {
      return false;
    }
  });
}

export async function restoreSession(): Promise<string> {
  try {
    return await refreshSession();
  } catch (error) {
    if (!(error instanceof SessionRejectedError)) throw error;

    const pending = (["stop", "start"] as const).find(
      isImpersonationTransitionPending,
    );
    if (!pending) throw error;

    try {
      const token = await (pending === "stop"
        ? recoverImpersonationExit()
        : recoverImpersonationStart());
      clearImpersonationTransitionPending(pending);
      return token;
    } catch (recoveryError) {
      if (recoveryError instanceof SessionRejectedError) {
        clearImpersonationTransitionPending(pending);
      }
      throw recoveryError;
    }
  }
}
