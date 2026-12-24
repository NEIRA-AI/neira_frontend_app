import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import type {
  AdminBillingDetail,
  AdminBillingInvoice,
} from "../../api/admin-billing-api";
import { dateTime } from "./formatting";
import { InvoiceBreakdown } from "./invoice-terms";
import type { OperationReview } from "./operation-values";

export function OperationPreview({
  account,
  invoice,
  review,
  pending,
  error,
  onEdit,
  onConfirm,
}: {
  account: AdminBillingDetail;
  invoice?: AdminBillingInvoice;
  review: OperationReview;
  pending: boolean;
  error: string | null;
  onEdit: () => void;
  onConfirm: () => void;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
  }, []);

  const { input, delta, expiresAt, fromNow } = review;
  const before = account.contacts_expires_at
    ? Date.parse(account.contacts_expires_at)
    : null;
  const stale = input.revision !== account.revision;
  const restored = account.restorations.find(
    (item) => item.id === input.expiration_id,
  );
  const locale = i18n.resolvedLanguage;
  const date = (value: string | null) =>
    dateTime(value, locale, account.timezone);

  return (
    <section aria-busy={pending} className="space-y-4 text-sm">
      <h3 className="font-semibold outline-none" ref={title} tabIndex={-1}>
        {t("operation.title")}
      </h3>
      {stale ? (
        <p className="text-danger" role="alert">
          {t("operation.errors.stale")}
        </p>
      ) : (
        <>
          <div className="space-y-2 rounded-xl bg-subtle p-3">
            <table className="w-full text-right tabular-nums">
              <thead className="text-xs text-muted">
                <tr>
                  <th />
                  <th className="font-normal" scope="col">
                    {t("operation.before")}
                  </th>
                  <th className="font-normal" scope="col">
                    {t("operation.after")}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="py-2 text-left font-normal" scope="row">
                    {t("operation.balance")}
                  </th>
                  <td>{account.contacts_balance.toLocaleString(locale)}</td>
                  <td className="font-semibold">
                    {(account.contacts_balance + delta).toLocaleString(locale)}
                    {delta !== 0 && (
                      <span className="ml-1 inline-block text-xs font-normal text-muted">
                        (
                        {delta.toLocaleString(locale, {
                          signDisplay: "always",
                        })}
                        )
                      </span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th className="text-left font-normal" scope="row">
                    {t("operation.expiry")}
                  </th>
                  <td className="pl-2">{date(account.contacts_expires_at)}</td>
                  <td className="pl-2 font-semibold">
                    {date(new Date(expiresAt).toISOString())}
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs leading-5 text-muted">
              {t("operation.timezone", { timezone: account.timezone })}
              {fromNow && (
                <span className="block">{t("operation.calculated")}</span>
              )}
            </p>
          </div>
          {before && before > expiresAt && (
            <p
              className="rounded-xl bg-warning-soft p-3 text-warning-ink"
              role="alert"
            >
              {t("operation.shorter")}
            </p>
          )}
          {restored && (
            <p>
              {t("payments.lastExpired", {
                total: restored.contacts.toLocaleString(locale),
                date: date(restored.expired_at),
              })}
            </p>
          )}
          {input.amount_kopecks && input.duration_days && input.paid_at && (
            <div className="space-y-3">
              <InvoiceBreakdown
                invoice={invoice}
                finalTerms={{
                  contacts: delta,
                  duration_days: input.duration_days,
                  amount_kopecks: input.amount_kopecks,
                }}
              />
              <p className="wrap-anywhere">
                {t("operation.invoiceNumber")} · {input.invoice_number}
              </p>
              <p>
                {t("operation.paidAt")} · {date(input.paid_at)}
              </p>
            </div>
          )}
          <p className="whitespace-pre-wrap wrap-anywhere">{input.reason}</p>
          {error && (
            <p className="text-danger" role="alert">
              {error}
            </p>
          )}
        </>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        <Button disabled={pending} onClick={onEdit} variant="outline">
          {t("operation.edit")}
        </Button>
        <Button
          disabled={pending || stale}
          onClick={onConfirm}
          variant={input.action === "debit" ? "danger" : "primary"}
        >
          {pending
            ? t("operation.saving")
            : error
              ? t("retry")
              : t(`operation.confirm.${input.action}`)}
        </Button>
      </div>
    </section>
  );
}
