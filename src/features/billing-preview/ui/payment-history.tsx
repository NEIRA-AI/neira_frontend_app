import { ChevronDown, CreditCard } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  formatDate,
  rubles,
  type HistoryState,
  type PaymentStatus,
  type PreviewPayment,
} from "../model/preview";

function PaymentBadge({ status }: { status: PaymentStatus }) {
  const { t } = useTranslation("billingPreview");
  return (
    <Badge
      className="font-medium"
      tone={
        status === "paid"
          ? "success"
          : status === "processing"
            ? "warning"
            : "neutral"
      }
    >
      {t(`history.statuses.${status}`)}
    </Badge>
  );
}

export function PaymentHistory({
  payments,
  state,
  onRetry,
  onReceipt,
}: {
  payments: PreviewPayment[];
  state: HistoryState;
  onRetry: () => void;
  onReceipt: (payment: PreviewPayment) => void;
}) {
  const { t, i18n } = useTranslation("billingPreview");
  const id = useId();
  const locale = i18n.resolvedLanguage ?? "ru";
  const [expanded, setExpanded] = useState<string | null>(null);
  const [visible, setVisible] = useState(5);
  const empty = state === "emptyHistory" || payments.length === 0;
  return (
    <section aria-labelledby={`${id}-history`} className="space-y-4">
      <h2 className="text-base font-semibold" id={`${id}-history`}>
        {t("history.title")}
      </h2>
      <div className="overflow-hidden rounded-2xl bg-surface p-4">
        {state === "loading" ? (
          <div
            aria-label={t("history.loading")}
            className="space-y-5 px-2 py-6"
            role="status"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <div
                className="flex animate-pulse justify-between gap-5 motion-reduce:animate-none"
                key={index}
              >
                <span className="h-4 w-1/4 rounded bg-subtle" />
                <span className="h-4 w-1/4 rounded bg-subtle" />
                <span className="h-4 w-1/5 rounded bg-subtle" />
              </div>
            ))}
            <span className="sr-only">{t("history.loading")}</span>
          </div>
        ) : state === "errorHistory" ? (
          <div
            className="flex min-h-[260px] flex-col items-center justify-center gap-4 text-center"
            role="alert"
          >
            <p className="text-sm text-muted">{t("history.loadError")}</p>
            <Button onClick={onRetry} size="sm">
              {t("actions.retry")}
            </Button>
          </div>
        ) : empty ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 px-5 text-center">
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
          </div>
        ) : (
          <>
            <div
              className="hidden grid-cols-[1fr_1fr_1fr_1fr_32px] gap-4 rounded-xl bg-subtle px-2 py-3 text-sm sm:grid"
              aria-hidden="true"
            >
              <span>{t("history.columns.date")}</span>
              <span className="text-right">
                {t("history.columns.contacts")}
              </span>
              <span className="text-right">{t("history.columns.amount")}</span>
              <span>{t("history.columns.status")}</span>
            </div>
            <ul className="divide-y divide-line">
              {payments.slice(0, visible).map((payment) => {
                const open = expanded === payment.id;
                const detailsId = `${id}-${payment.id}`;
                const details = [
                  [
                    t("history.details.paymentDate"),
                    formatDate(payment.date, locale),
                  ],
                  [t("history.details.paymentId"), payment.id],
                  [
                    t("history.details.createdAt"),
                    formatDate(payment.date, locale),
                  ],
                  [
                    t("history.details.duration"),
                    t("units.days", { count: payment.period }),
                  ],
                  [t("history.columns.amount"), rubles(payment.amount, locale)],
                  [
                    t("history.details.contactsCount"),
                    payment.contacts.toLocaleString(locale),
                  ],
                ];
                return (
                  <li key={payment.id}>
                    <div className="grid grid-cols-[minmax(0,1fr)_32px] items-center gap-4 px-2 py-4 text-sm sm:grid-cols-[1fr_1fr_1fr_1fr_32px]">
                      <div className="space-y-1.5 text-muted">
                        <div className="flex flex-wrap gap-x-2">
                          <span>{formatDate(payment.date, locale)}</span>
                          <span className="text-ink sm:hidden">
                            {rubles(payment.amount, locale)}
                          </span>
                        </div>
                        <span className="inline-block sm:hidden">
                          <PaymentBadge status={payment.status} />
                        </span>
                      </div>
                      <span className="hidden text-right text-muted tabular-nums sm:block">
                        {payment.contacts.toLocaleString(locale)}
                      </span>
                      <span className="hidden text-right text-muted tabular-nums sm:block">
                        {rubles(payment.amount, locale)}
                      </span>
                      <span className="hidden sm:block">
                        <PaymentBadge status={payment.status} />
                      </span>
                      <Button
                        aria-controls={detailsId}
                        aria-expanded={open}
                        aria-label={t(
                          open
                            ? "history.actions.collapse"
                            : "history.actions.expand",
                        )}
                        className="size-8 min-h-8 rounded-lg bg-ink-5 p-0 text-muted"
                        onClick={() => setExpanded(open ? null : payment.id)}
                        size="sm"
                        variant="ghost"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={cn("size-4", open && "rotate-180")}
                        />
                      </Button>
                    </div>
                    {open && (
                      <div
                        className="space-y-4 rounded-xl bg-subtle px-4 py-4 sm:px-5"
                        id={detailsId}
                      >
                        <h3 className="text-sm font-semibold">
                          {t("history.details.title")}
                        </h3>
                        <dl className="grid grid-cols-2 gap-4 sm:block sm:space-y-3">
                          {details.map(([label, value]) => (
                            <div
                              className="min-w-0 space-y-1 first:col-span-2 sm:flex sm:justify-between sm:gap-4 sm:space-y-0"
                              key={label}
                            >
                              <dt className="text-xs text-muted-strong sm:text-sm">
                                {label}
                              </dt>
                              <dd className="break-words text-sm sm:text-right">
                                {value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                        {payment.status === "paid" && (
                          <Button
                            className="w-full sm:w-auto"
                            onClick={() => onReceipt(payment)}
                            size="sm"
                          >
                            {t("history.actions.viewReceipt")}
                          </Button>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            {payments.length > visible && (
              <div className="mt-3 flex justify-center">
                <Button
                  onClick={() => setVisible((count) => count + 5)}
                  size="sm"
                  variant="ghost"
                >
                  {t("preview.more")}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
