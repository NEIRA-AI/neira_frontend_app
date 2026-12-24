import type {
  AdminBillingDetail,
  AdminBillingInvoice,
  AdminBillingOperation,
} from "../../api/admin-billing-api";
import type { operationTranslations } from "../../i18n/operations";
import { formString } from "../ai-form-values";

const day = 86_400_000;
export const invoiceDayLimit = 36_500;
export const contactLimit = 2_147_483_647;

export function localMinute(timestamp: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(timestamp);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

function parseMinute(value: string, timeZone: string) {
  const wallTime = Date.parse(`${value}Z`);
  if (!Number.isFinite(wallTime)) return null;

  // Try both sides of a clock change. A missing or ambiguous minute is unsafe.
  const matches = new Set<number>();
  for (const sample of [wallTime - day, wallTime + day]) {
    const offset = Date.parse(`${localMinute(sample, timeZone)}Z`) - sample;
    const candidate = wallTime - offset;
    if (
      Number.isFinite(candidate) &&
      localMinute(candidate, timeZone) === value
    )
      matches.add(candidate);
  }
  return matches.size === 1 ? [...matches][0]! : null;
}

function kopecks(value: string) {
  const match =
    /^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,](\d{1,2}))?$/.exec(value);
  if (!match) return null;
  const amount = Number(
    match[1]!.replace(/\s/g, "") + (match[2] ?? "").padEnd(2, "0"),
  );
  return Number.isSafeInteger(amount) ? amount : null;
}

export type OperationReview = {
  input: Omit<AdminBillingOperation, "request_id">;
  delta: number;
  expiresAt: number;
  fromNow: boolean;
};

export type OperationError = keyof typeof operationTranslations.ru.errors;

export type InvoiceTerms = Pick<
  AdminBillingInvoice,
  "contacts" | "duration_days" | "amount_kopecks"
>;

export function issuedTerms(invoice: AdminBillingInvoice): InvoiceTerms | null {
  if (
    invoice.issued_contacts == null ||
    invoice.issued_duration_days == null ||
    invoice.issued_amount_kopecks == null
  )
    return null;
  return {
    contacts: invoice.issued_contacts,
    duration_days: invoice.issued_duration_days,
    amount_kopecks: invoice.issued_amount_kopecks,
  };
}

export function paidTerms(invoice: AdminBillingInvoice): InvoiceTerms | null {
  if (
    invoice.paid_contacts == null ||
    invoice.paid_duration_days == null ||
    invoice.paid_amount_kopecks == null
  )
    return null;
  return {
    contacts: invoice.paid_contacts,
    duration_days: invoice.paid_duration_days,
    amount_kopecks: invoice.paid_amount_kopecks,
  };
}

export function readInvoice(
  form: FormData,
): (InvoiceTerms & { invoice_number: string }) | OperationError {
  const invoice_number = formString(form, "invoice_number");
  if (!invoice_number || invoice_number.length > 100) return "invoiceNumber";
  const amount_kopecks = kopecks(formString(form, "amount"));
  if (amount_kopecks === null) return "amount";
  if (amount_kopecks === 0) return "noPayment";
  const contacts = Number(formString(form, "contacts"));
  if (!Number.isInteger(contacts) || contacts < 1 || contacts > contactLimit)
    return "contacts";
  const duration_days = Number(formString(form, "duration_days"));
  if (
    !Number.isInteger(duration_days) ||
    duration_days < 1 ||
    duration_days > invoiceDayLimit
  )
    return "invoiceDays";
  return { invoice_number, contacts, duration_days, amount_kopecks };
}

export function reviewOperation(
  account: AdminBillingDetail,
  action: AdminBillingOperation["action"],
  invoice: AdminBillingInvoice | undefined,
  form: FormData,
  mode: string,
  reason: string,
): OperationReview | OperationError {
  if (invoice && action !== "payment") return "stale";
  if (!reason || reason.length > 500) return "reason";
  const input: OperationReview["input"] = {
    revision: account.revision,
    action,
    reason,
  };
  const now = Date.now();
  const deadline = account.contacts_expires_at
    ? Date.parse(account.contacts_expires_at)
    : 0;
  const active = deadline > now && account.period_contacts_granted > 0;
  if (
    !active &&
    (account.period_contacts_granted ||
      action === "debit" ||
      action === "expiry")
  )
    return "stale";

  let delta = 0;
  if (action === "restore") {
    const source = account.restorations.find(
      (item) => item.id === formString(form, "expiration_id"),
    );
    if (!source) return "expiration";
    input.expiration_id = source.id;
    delta = source.contacts;
  } else if (action === "grant" || action === "debit") {
    const contacts = Number(formString(form, "contacts"));
    if (!Number.isInteger(contacts) || contacts < 1 || contacts > contactLimit)
      return "contacts";
    if (
      action === "debit" &&
      contacts > account.contacts_balance - account.reserved
    )
      return "available";
    input.contacts = contacts;
    delta = action === "debit" ? -contacts : contacts;
  }

  if (action === "payment") {
    const terms = readInvoice(form);
    if (typeof terms === "string") return terms;
    Object.assign(input, terms);
    delta = terms.contacts;
    if (invoice) {
      if (
        invoice.workspace_id !== account.workspace_id ||
        invoice.status === "paid" ||
        invoice.status === "canceled"
      )
        return "stale";
      input.invoice_id = invoice.id;
      input.expected_invoice_status = invoice.status;
    }
    const paidAt = parseMinute(formString(form, "paid_at"), account.timezone);
    if (paidAt === null) return "date";
    if (paidAt > now) return "paidAt";
    input.paid_at = new Date(paidAt).toISOString();
  }

  let expiresAt = deadline;
  let fromNow = false;
  if (action === "payment" || mode === "extend") {
    const days =
      input.duration_days ?? Number(formString(form, "duration_days"));
    if (!Number.isInteger(days) || days < 1) return "days";
    expiresAt = (active ? deadline : now) + days * day;
    if (expiresAt >= Date.UTC(10000, 0, 1)) return "days";
    input.duration_days = days;
    fromNow = !active;
  } else if (mode === "exact") {
    const date = parseMinute(formString(form, "expires_at"), account.timezone);
    if (date === null) return "date";
    if (date <= now || date >= Date.UTC(10000, 0, 1)) return "future";
    if (action === "expiry" && date === deadline) return "unchanged";
    if (action === "restore" && date < deadline) return "shorter";
    input.expires_at = new Date(date).toISOString();
    expiresAt = date;
  } else if (!active) {
    return "future";
  } else if (action === "restore") {
    input.expires_at = account.contacts_expires_at;
  }
  return { input, delta, expiresAt, fromNow };
}
