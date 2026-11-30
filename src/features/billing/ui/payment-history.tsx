import { ChevronRight, CreditCard } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import type { BillingPayment } from "../api/billing-api";
import { currentDay, formatDate, rubles } from "../model/tariff";

export function PaymentHistory({
  payments,
  loading,
  failed,
  loadingMore,
  hasMore,
  timezone,
  onMore,
  onRetry,
  onPayment,
}: {
  payments: BillingPayment[];
  loading: boolean;
  failed: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  timezone: string;
  onMore: () => void;
  onRetry: () => void;
  onPayment: (id: string) => void;
}) {
  const { t, i18n } = useTranslation("billing");
  const id = useId();
  const locale = i18n.resolvedLanguage ?? "ru";

  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2 className="text-base font-semibold" id={id}>
        {t("history.title")}
      </h2>
      <div className="overflow-hidden rounded-2xl bg-surface p-4">
        <table
          aria-busy={loading}
          aria-labelledby={id}
          className="w-full table-fixed text-sm"
        >
          <thead className="hidden bg-subtle sm:table-header-group">
            <tr>
              <th
                className="rounded-l-xl px-2 py-3 text-left font-normal"
                scope="col"
              >
                {t("history.columns.date")}
              </th>
              <th className="px-2 py-3 text-right font-normal" scope="col">
                {t("history.columns.contacts")}
              </th>
              <th className="px-2 py-3 text-right font-normal" scope="col">
                {t("history.columns.amount")}
              </th>
              <th
                className="rounded-r-xl py-3 pr-10 pl-2 text-left font-normal"
                scope="col"
              >
                {t("history.columns.status")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {payments.length > 0 ? (
              payments.map((payment) => {
                const date = formatDate(
                  currentDay(timezone, new Date(payment.created_at)),
                  locale,
                );
                const amount = rubles(payment.amount_kopecks / 100, locale);
                const contacts = payment.contacts.toLocaleString(locale);
                return (
                  <tr key={payment.id}>
                    <td className="px-2 py-4 text-muted">
                      <p>{date}</p>
                      <p className="mt-1 text-xs">
                        {t(`paymentMethod.providers.${payment.provider}.name`)}
                      </p>
                      <p className="mt-1 text-xs sm:hidden">
                        {contacts}{" "}
                        {t("units.contacts", { count: payment.contacts })}
                      </p>
                      <p className="mt-1 text-xs font-medium text-ink tabular-nums sm:hidden">
                        {amount}
                      </p>
                    </td>
                    <td className="hidden px-2 py-4 text-right text-muted tabular-nums sm:table-cell">
                      {contacts}
                    </td>
                    <td className="hidden px-2 py-4 text-right text-muted tabular-nums sm:table-cell">
                      {amount}
                    </td>
                    <td className="py-4 pl-2">
                      <div className="flex flex-wrap items-center justify-between gap-1 sm:pr-2">
                        <Badge
                          className="max-w-full font-medium whitespace-normal"
                          tone={
                            payment.status === "succeeded"
                              ? "success"
                              : payment.status === "canceled"
                                ? "neutral"
                                : "warning"
                          }
                        >
                          {t(`history.statuses.${payment.status}`)}
                        </Badge>
                        <Button
                          aria-label={t("history.details")}
                          className="size-8 min-h-8 rounded-lg bg-ink-5 p-0 text-muted"
                          onClick={() => onPayment(payment.id)}
                          size="sm"
                          variant="ghost"
                        >
                          <ChevronRight aria-hidden="true" className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={4}>
                  <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 px-5 text-center">
                    {loading ? (
                      <p className="text-sm text-muted" role="status">
                        {t("history.loading")}
                      </p>
                    ) : failed ? (
                      <div
                        className="space-y-3 text-sm text-muted"
                        role="alert"
                      >
                        <p>{t("history.error")}</p>
                        <Button onClick={onRetry} size="sm">
                          {t("actions.retry")}
                        </Button>
                      </div>
                    ) : (
                      <>
                        <span className="rounded-xl bg-brand-soft p-3">
                          <CreditCard
                            aria-hidden="true"
                            className="size-6 text-brand-strong"
                          />
                        </span>
                        <div className="space-y-2">
                          <p className="text-base font-semibold">
                            {t("history.empty.title")}
                          </p>
                          <p className="text-xs leading-5 text-muted">
                            {t("history.empty.descriptionFirst")}
                            <br />
                            {t("history.empty.descriptionSecond")}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {failed && payments.length > 0 && (
          <div
            className="mt-3 flex items-center justify-center gap-2 text-xs text-danger"
            role="alert"
          >
            {t("history.error")}
            <Button onClick={onRetry} size="sm" variant="ghost">
              {t("actions.retry")}
            </Button>
          </div>
        )}
        {hasMore && (
          <div className="mt-3 flex justify-center">
            <Button
              disabled={loadingMore}
              onClick={onMore}
              size="sm"
              variant="ghost"
            >
              {t(loadingMore ? "history.loading" : "history.more")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
