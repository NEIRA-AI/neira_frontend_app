import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Input } from "@/shared/ui/input";

import type { AdminBillingInvoice } from "../../api/admin-billing-api";
import { SettingField, SettingNumber } from "../ai-settings-fields";
import { dateTime, money } from "./formatting";
import {
  contactLimit,
  invoiceDayLimit,
  issuedTerms,
  paidTerms,
  type InvoiceTerms,
} from "./operation-values";

function TermsRow({
  title,
  terms,
  date,
  note,
  highlight,
}: {
  title: string;
  terms: InvoiceTerms;
  date?: string | null;
  note?: string | null;
  highlight?: boolean;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  return (
    <div
      className={cn(
        "space-y-1 px-4 py-3 text-sm",
        highlight && "bg-brand-soft",
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className={cn("font-medium", highlight && "text-brand-strong")}>
          {title}
        </h4>
        {date && (
          <span className="text-xs text-muted tabular-nums">
            {dateTime(date, locale)} ·{" "}
            {Intl.DateTimeFormat().resolvedOptions().timeZone}
          </span>
        )}
      </div>
      <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 tabular-nums">
        <span>
          {t("operation.package", {
            contacts: terms.contacts.toLocaleString(locale),
            days: terms.duration_days,
          })}
        </span>
        <strong className="font-semibold">
          {money(terms.amount_kopecks, locale)}
        </strong>
      </p>
      {note && (
        <p className="whitespace-pre-wrap wrap-anywhere text-muted">{note}</p>
      )}
    </div>
  );
}

export function InvoiceBreakdown({
  invoice,
  finalTerms,
}: {
  invoice?: AdminBillingInvoice;
  finalTerms?: InvoiceTerms;
}) {
  const { t } = useTranslation("adminConsole");
  const issued = invoice && issuedTerms(invoice);
  const paid = invoice && paidTerms(invoice);
  const previous = issued ?? invoice;
  const changed =
    finalTerms &&
    previous &&
    (previous.contacts !== finalTerms.contacts ||
      previous.duration_days !== finalTerms.duration_days ||
      previous.amount_kopecks !== finalTerms.amount_kopecks);
  return (
    <div className="space-y-2">
      <div className="divide-y divide-line overflow-hidden rounded-xl bg-subtle">
        {invoice && (
          <TermsRow title={t("operation.requested")} terms={invoice} />
        )}
        {issued && (
          <TermsRow
            title={t("operation.issuedTerms")}
            terms={issued}
            date={invoice?.issued_at}
            note={invoice?.issued_note}
          />
        )}
        {paid && (
          <TermsRow
            title={t("operation.settled")}
            terms={paid}
            date={invoice?.paid_at}
            note={invoice?.paid_note}
            highlight
          />
        )}
        {finalTerms && (
          <TermsRow
            title={t("operation.actual")}
            terms={finalTerms}
            highlight
          />
        )}
      </div>
      {changed && (
        <p className="text-sm text-warning-ink" role="status">
          {t(issued ? "operation.differentIssued" : "operation.different")}
        </p>
      )}
    </div>
  );
}

function amountInput(kopecks: number) {
  const digits = String(kopecks).padStart(3, "0");
  return digits.endsWith("00")
    ? digits.slice(0, -2)
    : digits.slice(0, -2) + "." + digits.slice(-2);
}

export function InvoiceFields({ invoice }: { invoice?: AdminBillingInvoice }) {
  const { t } = useTranslation("adminConsole");
  const terms = invoice && (issuedTerms(invoice) ?? invoice);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <SettingField label={t("operation.invoiceNumber")}>
        {(field) => (
          <Input
            {...field}
            className="min-h-10 px-3 read-only:bg-subtle"
            defaultValue={invoice?.invoice_number ?? ""}
            maxLength={100}
            name="invoice_number"
            readOnly={Boolean(invoice?.invoice_number)}
            required
          />
        )}
      </SettingField>
      <SettingField label={t("operation.amount")}>
        {(field) => (
          <Input
            {...field}
            className="min-h-10 px-3 tabular-nums"
            inputMode="decimal"
            name="amount"
            defaultValue={terms ? amountInput(terms.amount_kopecks) : ""}
            required
          />
        )}
      </SettingField>
      <SettingNumber
        inputMode="numeric"
        label={t("operation.contacts")}
        max={contactLimit}
        min={1}
        defaultValue={terms?.contacts}
        name="contacts"
        required
        step={1}
      />
      <SettingNumber
        inputMode="numeric"
        label={t("operation.invoiceDays")}
        max={invoiceDayLimit}
        min={1}
        defaultValue={terms?.duration_days ?? 30}
        name="duration_days"
        required
        step={1}
      />
    </div>
  );
}

export function OperationComment({
  label,
  maxLength = 500,
  required = false,
}: {
  label: string;
  maxLength?: number;
  required?: boolean;
}) {
  return (
    <SettingField label={label}>
      {(field) => (
        <textarea
          {...field}
          className="block w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15"
          maxLength={maxLength}
          name="comment"
          required={required}
          rows={2}
        />
      )}
    </SettingField>
  );
}
