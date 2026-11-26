import { AlertCircle, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import paymentError from "../assets/payment-error.png";
import paymentSuccess from "../assets/payment-success.png";
import {
  formatDate,
  rubles,
  type Package,
  type PaymentResult,
} from "../model/preview";
import { BillingDialog } from "./billing-dialog";

export function PaymentResultDialog({
  value,
  result,
  onClose,
}: {
  value: Package;
  result: PaymentResult;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("billingPreview");
  const locale = i18n.resolvedLanguage ?? "ru";
  const rows = [
    [t("paymentStatus.details.amount"), rubles(value.amount, locale)],
    [
      t("paymentStatus.details.contacts"),
      value.contacts.toLocaleString(locale),
    ],
    [t("paymentStatus.details.validUntil"), formatDate(value.expires, locale)],
  ];
  return (
    <BillingDialog
      description={t(`paymentStatus.${result}.description`)}
      onClose={onClose}
      title={t(`paymentStatus.${result}.title`)}
      visual={
        result === "pending" ? (
          <Loader2
            aria-hidden="true"
            className="size-[60px] animate-spin text-brand motion-reduce:animate-none"
          />
        ) : (
          <img
            alt=""
            className="h-[120px] w-32 object-contain"
            src={result === "success" ? paymentSuccess : paymentError}
          />
        )
      }
    >
      <div className="mt-7 space-y-3">
        <h3 className="text-base font-semibold">
          {t("paymentStatus.details.title")}
        </h3>
        <dl className="divide-y divide-line rounded-xl bg-subtle px-5 py-2">
          {rows.map(([label, value]) => (
            <div
              className="flex items-center justify-between gap-3 py-3"
              key={label}
            >
              <dt className="text-sm text-muted-strong">{label}</dt>
              <dd className="text-right text-base font-semibold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {result === "error" && (
          <p className="flex items-start gap-2 rounded-xl bg-brand-soft p-4 text-sm leading-5">
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-strong"
            />
            {t("paymentStatus.error.hint")}
          </p>
        )}
        {result === "pending" && (
          <p className="text-center text-xs leading-5 text-muted">
            {t("paymentStatus.pending.hint")}
          </p>
        )}
      </div>
      <div className="mt-7 flex justify-center">
        <Button className="min-h-12 w-full max-w-[306px]" onClick={onClose}>
          {t("actions.close")}
        </Button>
      </div>
    </BillingDialog>
  );
}
