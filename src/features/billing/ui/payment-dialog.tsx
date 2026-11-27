import { useState } from "react";
import { Info } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import yoomoney from "../assets/ymoney.svg";
import robokassa from "../assets/robokassa.svg";
import { rubles, type Package } from "../model/tariff";
import { BillingDialog } from "./billing-dialog";
import { RequestDialog } from "./request-dialog";

export function PaymentDialog({
  value,
  onClose,
}: {
  value: Package;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("billing");
  const [invoice, setInvoice] = useState(false);
  if (invoice)
    return (
      <RequestDialog
        kind="invoice"
        onBack={() => setInvoice(false)}
        onClose={onClose}
      />
    );
  return (
    <BillingDialog
      description={`${value.contacts.toLocaleString(i18n.resolvedLanguage)} ${t("units.contacts", { count: value.contacts })} — ${rubles(value.amount, i18n.resolvedLanguage ?? "ru")}`}
      onClose={onClose}
      title={t("paymentMethod.title")}
    >
      <div className="mt-5 space-y-3">
        {(
          [
            { id: "yoomoney", logo: yoomoney },
            { id: "robokassa", logo: robokassa },
          ] as const
        ).map((provider) => (
          <button
            aria-label={t(`paymentMethod.providers.${provider.id}.name`)}
            className="relative grid w-full cursor-not-allowed grid-cols-[100px_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 border-transparent bg-subtle px-4 py-8 text-left"
            disabled
            key={provider.id}
            type="button"
          >
            <img
              alt=""
              className="h-10 w-[100px] shrink-0 object-contain object-left dark:brightness-0 dark:invert"
              src={provider.logo}
            />
            <span className="min-w-0 space-y-1.5">
              <span className="block text-base font-bold">
                {t(`paymentMethod.providers.${provider.id}.name`)}
              </span>
              <span className="inline-block rounded-full bg-info-soft px-2.5 py-1 text-xs text-ink">
                {t(`paymentMethod.providers.${provider.id}.description`)}
              </span>
            </span>
          </button>
        ))}
      </div>
      <Button
        className="mt-4 min-h-7 gap-1 px-0 text-xs text-brand-strong"
        onClick={() => setInvoice(true)}
        size="sm"
        variant="ghost"
      >
        <Info aria-hidden="true" className="size-4" />
        <span className="underline underline-offset-2">
          {t("paymentMethod.invoice.action")}
        </span>
      </Button>
    </BillingDialog>
  );
}
