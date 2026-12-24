import type {
  BillingPayment,
  BillingProvider,
  PackageSelection,
} from "../api/billing-api";
import type { BillingScope } from "./use-billing-balance";

type CheckoutAttempt = { requestId: string; paymentId?: string };

const memory = new Map<string, CheckoutAttempt>();

function attemptKey(
  { userId, workspaceId }: BillingScope,
  selection: Pick<BillingPayment, "contacts" | "duration_days">,
  provider: BillingProvider,
) {
  // Reuse the original YooKassa key when resuming older attempts.
  const providerSuffix = provider === "yookassa" ? "" : `.${provider}`;
  return `neira.billing.checkout.${userId}.${workspaceId}.${selection.contacts}.${selection.duration_days}${providerSuffix}`;
}

function getAttempt(key: string): CheckoutAttempt | undefined {
  if (memory.has(key)) return memory.get(key);
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (
      stored &&
      typeof stored === "object" &&
      "requestId" in stored &&
      typeof stored.requestId === "string"
    ) {
      const paymentId =
        "paymentId" in stored && typeof stored.paymentId === "string"
          ? stored.paymentId
          : undefined;
      return { requestId: stored.requestId, paymentId };
    }
  } catch {
    // In-memory state keeps retries safe when session storage is unavailable.
  }
}

function saveAttempt(key: string, value: CheckoutAttempt) {
  memory.set(key, value);
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The current tab can continue to use its in-memory idempotency key.
  }
}

export function getCheckoutRequestId(
  scope: BillingScope,
  selection: PackageSelection,
  provider: BillingProvider,
) {
  const key = attemptKey(scope, selection, provider);
  const existing = getAttempt(key);
  if (existing) return existing.requestId;

  const requestId = crypto.randomUUID();
  saveAttempt(key, { requestId });
  return requestId;
}

export function rememberCheckoutPayment(
  scope: BillingScope,
  payment: BillingPayment,
  requestId: string,
) {
  if (payment.provider === "invoice") return;
  saveAttempt(attemptKey(scope, payment, payment.provider), {
    requestId,
    paymentId: payment.id,
  });
}

export function clearCompletedCheckout(
  scope: BillingScope,
  payment: BillingPayment,
) {
  if (
    payment.provider === "invoice" ||
    (payment.status !== "succeeded" && payment.status !== "canceled")
  )
    return;
  const key = attemptKey(scope, payment, payment.provider);
  if (getAttempt(key)?.paymentId !== payment.id) return;
  memory.delete(key);
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Storage is optional.
  }
}

export function checkoutUrl(
  provider: BillingProvider,
  value: string | null,
): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.port || url.username || url.password)
      return null;
    const host = url.hostname;
    if (provider === "robokassa") {
      return host === "auth.robokassa.ru" &&
        url.pathname === "/Merchant/Index.aspx"
        ? url.href
        : null;
    }
    if (provider !== "yookassa") return null;
    return ["yoomoney.ru", "yookassa.ru"].some(
      (domain) => host === domain || host.endsWith(`.${domain}`),
    )
      ? url.href
      : null;
  } catch {
    return null;
  }
}
