import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/button";
import { formatDate, rubles, type PreviewPayment } from "../model/preview";
import { BillingDialog } from "./billing-dialog";

export function ReceiptDialog({
  payment,
  onClose,
}: {
  payment: PreviewPayment;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("billingPreview");
  const locale = i18n.resolvedLanguage ?? "ru";
  const rows = [
    [t("history.details.paymentId"), payment.id],
    [t("history.details.paymentDate"), formatDate(payment.date, locale)],
    [
      t("history.details.contactsCount"),
      payment.contacts.toLocaleString(locale),
    ],
    [t("history.details.duration"), t("units.days", { count: payment.period })],
    [t("history.columns.amount"), rubles(payment.amount, locale)],
  ];
  return (
    <BillingDialog
      description={t("preview.receiptNote")}
      onClose={onClose}
      title={t("preview.receipt")}
    >
      <dl className="mt-5 divide-y divide-dashed divide-line rounded-xl bg-subtle px-4">
        {rows.map(([label, value]) => (
          <div
            className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-3 text-sm"
            key={label}
          >
            <dt className="text-muted-strong">{label}</dt>
            <dd className="min-w-0 break-words text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <Button className="mt-5 w-full" onClick={onClose}>
        {t("actions.close")}
      </Button>
    </BillingDialog>
  );
}
