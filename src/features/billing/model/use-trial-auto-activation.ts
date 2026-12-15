import { useEffect, useRef } from "react";

import { useAuth } from "@/features/auth";

import { useBillingBalance, useGrantBillingTrial } from "./use-billing-balance";

/**
 * The server grants the trial when a workspace is created. This claims it for
 * workspaces that missed that grant (older workspaces or a failed attempt),
 * once per workspace and session, as the previous cabinet did on entry.
 */
export function useTrialAutoActivation() {
  const { user, workspaceId, workspaces } = useAuth();
  const role = workspaces.find(
    (workspace) => workspace.id === workspaceId,
  )?.role;
  const canManage =
    !!user && !user.impersonation && (role === "owner" || role === "admin");
  const balance = useBillingBalance(canManage ? workspaceId : null);
  const trial = useGrantBillingTrial({
    userId: user?.id ?? "",
    workspaceId: workspaceId ?? "",
  });
  const attempted = useRef(new Set<string>());
  const { mutate } = trial;

  useEffect(() => {
    if (!canManage || !workspaceId || !balance.data?.trial_available) return;
    if (attempted.current.has(workspaceId)) return;
    attempted.current.add(workspaceId);
    mutate();
  }, [balance.data?.trial_available, canManage, mutate, workspaceId]);
}
