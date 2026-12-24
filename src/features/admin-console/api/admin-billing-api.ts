import { isAxiosError } from "axios";

import { api } from "@/shared/api/client";
import type { components, paths } from "@/shared/api/generated/schema";

type Schemas = components["schemas"];
export type AdminBillingAccount = Schemas["AdminBillingAccount"];
export type AdminBillingDetail = Schemas["AdminBillingDetail"];
export type AdminBillingInvoice = Schemas["AdminBillingInvoice"];
export type AdminBillingInvoiceUpdate = Schemas["AdminBillingInvoiceUpdate"];
export type AdminBillingMovement = Schemas["AdminBillingMovement"];
export type AdminBillingOperation = Schemas["AdminBillingOperation"];

const root = "/admin-console/billing";
export const pageSize = 20;
type BillingParams<T extends "accounts" | "invoices" | "movements"> =
  NonNullable<
    paths[`/api/v1/admin-console/billing/${T}`]["get"]["parameters"]["query"]
  >;
export type MovementFilters = BillingParams<"movements">;
export type InvoiceFilters = BillingParams<"invoices">;

export async function listAccounts(
  params: BillingParams<"accounts">,
  signal: AbortSignal,
) {
  return (
    await api.get<AdminBillingAccount[]>(`${root}/accounts`, { params, signal })
  ).data;
}

export async function getAccount(workspaceId: string, signal: AbortSignal) {
  return (
    await api.get<AdminBillingDetail>(`${root}/accounts/${workspaceId}`, {
      signal,
    })
  ).data;
}

export async function listInvoices(
  params: InvoiceFilters,
  signal: AbortSignal,
) {
  return (
    await api.get<AdminBillingInvoice[]>(`${root}/invoices`, { params, signal })
  ).data;
}

export async function listMovements(
  params: MovementFilters,
  signal: AbortSignal,
) {
  return (
    await api.get<AdminBillingMovement[]>(`${root}/movements`, {
      params,
      signal,
    })
  ).data;
}

export async function updateInvoice(
  id: string,
  input: AdminBillingInvoiceUpdate,
) {
  return (await api.post<AdminBillingInvoice>(`${root}/invoices/${id}`, input))
    .data;
}

export async function applyOperation(
  workspaceId: string,
  input: AdminBillingOperation,
) {
  return (
    await api.post<Schemas["AdminBillingResult"]>(
      `${root}/accounts/${workspaceId}/operations`,
      input,
    )
  ).data;
}

export function billingError(error: unknown) {
  if (!isAxiosError(error)) return "unknown";
  switch (error.response?.data?.detail?.code) {
    case "workspace_not_found":
    case "invoice_not_found":
      return "missing";
    case "stale_revision":
    case "invoice_number_mismatch":
    case "invoice_status_conflict":
    case "already_restored":
    case "expiration_not_found":
      return "stale";
    case "duplicate_invoice_number":
      return "duplicate";
    case "idempotency_conflict":
      return "conflict";
    case "invalid_expiration":
      return "date";
    case "insufficient_contacts":
      return "insufficient";
    default:
      return error.response?.status === 422 ? "invalid" : "unknown";
  }
}
