import { useEffect, useState } from "react";

import { useAuth } from "@/features/auth";
import { useBillingBalance } from "@/features/billing";

const maxTimeout = 2_147_483_647;
const lowShare = 0.2;

export type ContactsState = {
  level: "normal" | "low" | "empty";
  remaining: number;
  total: number;
  exhaustedAt: string | null;
};

/**
 * Contact balance of the current workspace. `visible` is false for roles that
 * cannot manage billing; `state` is null until the balance is loaded.
 */
export function useContactsState(): {
  visible: boolean;
  state: ContactsState | null;
} {
  const { workspaceId, workspaces } = useAuth();
  const role = workspaces.find(({ id }) => id === workspaceId)?.role;
  const visible = role === "owner" || role === "admin";
  const { data } = useBillingBalance(visible ? workspaceId : null);
  const [clock, setClock] = useState(Date.now);
  const deadline = Date.parse(data?.contacts_expires_at ?? "");

  useEffect(() => {
    if (!Number.isFinite(deadline) || deadline <= clock) return;
    // Browser timers cannot wait for a whole 30–90 day contact period at once.
    const timer = window.setTimeout(
      () => setClock(Date.now()),
      Math.min(Math.max(0, deadline - Date.now()), maxTimeout),
    );
    return () => window.clearTimeout(timer);
  }, [clock, deadline]);

  if (!data) return { visible, state: null };
  const expired = Number.isFinite(deadline) && deadline <= clock;
  const remaining = expired ? 0 : data.contacts_balance;
  const total = data.period_contacts_granted;
  return {
    visible,
    state: {
      level:
        remaining <= 0
          ? "empty"
          : remaining < total * lowShare
            ? "low"
            : "normal",
      remaining,
      total,
      exhaustedAt:
        data.contacts_exhausted_at ??
        (expired ? data.contacts_expires_at : null),
    },
  };
}
