import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { isAxiosError } from "axios";

import {
  applyOperation,
  getAccount,
  listAccounts,
  listInvoices,
  listMovements,
  pageSize,
  updateInvoice,
  type AdminBillingOperation,
  type AdminBillingInvoiceUpdate,
  type MovementFilters,
  type InvoiceFilters,
} from "../api/admin-billing-api";

export type BillingAccess = { userId: string; onLock: () => void };
const key = (scope: BillingAccess) =>
  ["private", "admin-console", "billing", scope.userId] as const;
const options = { gcTime: 0, retry: false } as const;

function useLockOnDenial(error: unknown, { onLock }: BillingAccess) {
  useEffect(() => {
    if (isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0))
      onLock();
  }, [error, onLock]);
}

export function useAccounts(scope: BillingAccess, q: string, offset: number) {
  const query = useQuery({
    ...options,
    queryKey: [...key(scope), "accounts", q, offset],
    queryFn: ({ signal }) =>
      listAccounts({ q, offset, limit: pageSize + 1 }, signal),
  });
  useLockOnDenial(query.error, scope);
  return query;
}

export function useAccount(scope: BillingAccess, id: string) {
  const query = useQuery({
    ...options,
    queryKey: [...key(scope), "account", id],
    queryFn: ({ signal }) => getAccount(id, signal),
  });
  useLockOnDenial(query.error, scope);
  return query;
}

export function useInvoices(scope: BillingAccess, filters: InvoiceFilters) {
  const query = useQuery({
    ...options,
    queryKey: [...key(scope), "invoices", filters],
    queryFn: ({ signal }) =>
      listInvoices({ ...filters, limit: pageSize + 1 }, signal),
  });
  useLockOnDenial(query.error, scope);
  return query;
}

export function useMovements(scope: BillingAccess, filters: MovementFilters) {
  const query = useQuery({
    ...options,
    queryKey: [...key(scope), "movements", filters],
    queryFn: ({ signal }) =>
      listMovements({ ...filters, limit: pageSize + 1 }, signal),
  });
  useLockOnDenial(query.error, scope);
  return query;
}

export function useApplyOperation(scope: BillingAccess, workspaceId: string) {
  const client = useQueryClient();
  const mutation = useMutation({
    ...options,
    mutationFn: (input: AdminBillingOperation) =>
      applyOperation(workspaceId, input),
    onSettled: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: key(scope) }),
        client.invalidateQueries({
          queryKey: ["private", "billing", scope.userId, workspaceId],
        }),
      ]);
    },
  });
  useLockOnDenial(mutation.error, scope);
  return mutation;
}

export function useUpdateInvoice(scope: BillingAccess, id: string) {
  const client = useQueryClient();
  const mutation = useMutation({
    ...options,
    mutationFn: (input: AdminBillingInvoiceUpdate) => updateInvoice(id, input),
    onSettled: () =>
      client.invalidateQueries({ queryKey: [...key(scope), "invoices"] }),
  });
  useLockOnDenial(mutation.error, scope);
  return mutation;
}
