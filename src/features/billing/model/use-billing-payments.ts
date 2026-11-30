import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import {
  billingPageSize,
  getBillingPayment,
  listBillingPayments,
  type BillingPayment,
} from "../api/billing-api";
import { clearCompletedCheckout } from "./checkout-attempt";
import {
  balanceKey,
  billingKey,
  type BillingScope,
} from "./use-billing-balance";

export const paymentsKey = (scope: BillingScope) =>
  [...billingKey(scope), "payments"] as const;
export const paymentKey = (scope: BillingScope, id: string) =>
  [...billingKey(scope), "payment", id] as const;

export function isUnsettled(status: BillingPayment["status"]) {
  return (
    status === "pending" ||
    status === "waiting_for_capture" ||
    status === "creation_unconfirmed"
  );
}

export function useBillingPayments(scope: BillingScope) {
  const { userId, workspaceId } = scope;
  const queryClient = useQueryClient();
  const previousSuccessful = useRef<Set<string>>(null);
  const history = useInfiniteQuery({
    queryKey: paymentsKey(scope),
    queryFn: ({ pageParam, signal }) =>
      listBillingPayments(scope.workspaceId, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _pages, offset) =>
      lastPage.length === billingPageSize
        ? offset + billingPageSize
        : undefined,
    staleTime: 10_000,
    refetchOnWindowFocus: true,
    refetchInterval: ({ state }) =>
      state.data?.pages[0]?.some(
        (payment) =>
          payment.status === "pending" ||
          payment.status === "waiting_for_capture",
      )
        ? 15_000
        : false,
  });
  const firstPage = history.data?.pages[0];

  useEffect(() => {
    if (!firstPage) return;
    const target = { userId, workspaceId };
    const successful = new Set<string>();
    for (const payment of firstPage) {
      if (payment.status === "succeeded") successful.add(payment.id);
      clearCompletedCheckout(target, payment);
    }
    const previous = previousSuccessful.current;
    if (previous && [...successful].some((id) => !previous.has(id))) {
      void queryClient.invalidateQueries({ queryKey: balanceKey(target) });
    }
    previousSuccessful.current = successful;
  }, [firstPage, queryClient, userId, workspaceId]);

  return history;
}

export function useBillingPayment(scope: BillingScope, id: string) {
  return useQuery({
    queryKey: paymentKey(scope, id),
    queryFn: ({ signal }) => getBillingPayment(scope.workspaceId, id, signal),
    refetchOnWindowFocus: ({ state }) =>
      !state.data || isUnsettled(state.data.status) ? "always" : false,
    refetchInterval: ({ state }) =>
      state.data && isUnsettled(state.data.status) && state.dataUpdateCount < 30
        ? state.data.status === "creation_unconfirmed"
          ? 15_000
          : 4_000
        : false,
    retry: false,
  });
}
