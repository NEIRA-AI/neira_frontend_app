import { skipToken, useQuery } from "@tanstack/react-query";

import { useAuth } from "@/features/auth";

import { getBillingBalance } from "../api/billing-api";

export type BillingScope = { userId: string; workspaceId: string };

export const billingKey = ({ userId, workspaceId }: BillingScope) =>
  ["private", "billing", userId, workspaceId] as const;

export const balanceKey = (scope: BillingScope) =>
  [...billingKey(scope), "balance"] as const;

export function useBillingBalance(workspaceId: string | null) {
  const { user, status } = useAuth();
  const scope = { userId: user?.id ?? "", workspaceId: workspaceId ?? "" };

  return useQuery({
    queryKey: balanceKey(scope),
    queryFn:
      status === "authenticated" && user && workspaceId
        ? ({ signal }) => getBillingBalance(scope.workspaceId, signal)
        : skipToken,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}
