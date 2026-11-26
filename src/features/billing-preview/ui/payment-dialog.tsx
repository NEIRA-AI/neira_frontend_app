import { useEffect, useState } from "react";
import { Info, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import yoomoney from "../assets/ymoney.svg";
import robokassa from "../assets/robokassa.svg";
import { rubles, type Package, type PaymentMethod } from "../model/preview";
import { BillingDialog } from "./billing-dialog";
import { RequestDialog } from "./request-dialog";

export function PaymentDialog({
  value,
  failRequest,
  onClose,
  onPay,
}: {
  value: Package;
  failRequest: boolean;
  onClose: () => void;
  onPay: (method: PaymentMethod) => void;
}) {
  const { t, i18n } = useTranslation("billingPreview");
  const [invoice, setInvoice] = useState(false);
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  useEffect(() => {
    if (!method) return;
    const timer = window.setTimeout(() => onPay(method), 650);
    return () => window.clearTimeout(timer);
  }, [method, onPay]);
  if (invoice)
    return (
      <RequestDialog
        fail={failRequest}
        kind="invoice"
        onBack={() => setInvoice(false)}
        onClose={onClose}
      />
    );
  return (
    <BillingDialog
      busy={method !== null}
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
            className="relative grid w-full cursor-pointer grid-cols-[100px_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 border-transparent bg-subtle px-4 py-8 text-left hover:border-brand-20 focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60"
            disabled={method !== null}
            key={provider.id}
            onClick={() => setMethod(provider.id)}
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
            {method === provider.id && (
              <Loader2
                aria-hidden="true"
                className="absolute top-3 right-3 size-4 animate-spin motion-reduce:animate-none"
              />
            )}
          </button>
        ))}
      </div>
      <Button
        className="mt-4 min-h-7 gap-1 px-0 text-xs text-brand-strong"
        disabled={method !== null}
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
