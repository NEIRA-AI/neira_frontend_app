import { api } from "@/shared/api/client";

import type { components } from "@/shared/api/generated/schema";

type BillingSchemas = components["schemas"];
export type BillingBalance = BillingSchemas["BillingBalanceRead"];
export type BillingQuote = BillingSchemas["BillingQuoteRead"];
export type BillingPayment = BillingSchemas["BillingPaymentRead"];
export type BillingProvider = BillingPayment["provider"];
export type BillingProviderAvailability = Record<BillingProvider, boolean>;
export type BillingPaymentInput = BillingSchemas["BillingPaymentCreate"];
export type PackageSelection = Pick<
  BillingPaymentInput,
  "contacts" | "duration_days"
>;
export const billingPageSize = 50;

function workspaceConfig(workspaceId: string, signal?: AbortSignal) {
  return { workspace: true, workspaceScopeId: workspaceId, signal };
}

export async function getBillingBalance(
  workspaceId: string,
  signal?: AbortSignal,
) {
  const { data } = await api.get<BillingBalance>(
    "/billing/balance",
    workspaceConfig(workspaceId, signal),
  );
  return data;
}

export async function grantBillingTrial(workspaceId: string) {
  const { data } = await api.post<BillingBalance>(
    "/billing/trial",
    null,
    workspaceConfig(workspaceId),
  );
  return data;
}

export async function getPackageQuote(
  workspaceId: string,
  selection: PackageSelection,
  signal?: AbortSignal,
) {
  const { data } = await api.get<BillingQuote>("/billing/quote", {
    ...workspaceConfig(workspaceId, signal),
    params: selection,
  });
  return data;
}

export async function startBillingPayment(
  workspaceId: string,
  input: BillingPaymentInput & { provider: BillingProvider },
) {
  const { data } = await api.post<BillingPayment>(
    "/billing/payments",
    input,
    workspaceConfig(workspaceId),
  );
  return data;
}

export async function getBillingPayment(
  workspaceId: string,
  id: string,
  signal?: AbortSignal,
) {
  const { data } = await api.get<BillingPayment>(
    `/billing/payments/${encodeURIComponent(id)}`,
    workspaceConfig(workspaceId, signal),
  );
  return data;
}

export async function listBillingPayments(
  workspaceId: string,
  offset: number,
  signal?: AbortSignal,
) {
  const { data } = await api.get<BillingPayment[]>("/billing/payments", {
    ...workspaceConfig(workspaceId, signal),
    params: { offset, limit: billingPageSize },
  });
  return data;
}

export type InvoiceRequestInput = BillingSchemas["BillingInvoiceRequestCreate"];
type InvoiceRequestReceipt = BillingSchemas["BillingInvoiceRequestRead"];

export async function createBillingInvoiceRequest(
  workspaceId: string,
  input: InvoiceRequestInput,
) {
  const { data } = await api.post<InvoiceRequestReceipt>(
    "/billing/invoice-requests",
    input,
    workspaceConfig(workspaceId),
  );
  return data;
}
