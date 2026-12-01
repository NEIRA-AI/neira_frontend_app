import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Info, Loader2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

import {
  startBillingPayment,
  type BillingProvider,
  type BillingProviderAvailability,
  type BillingQuote,
} from "../api/billing-api";
import robokassa from "../assets/robokassa.svg";
import yookassaLight from "../assets/yookassa-black.svg";
import yookassaDark from "../assets/yookassa-white.svg";
import {
  checkoutUrl,
  getCheckoutRequestId,
  rememberCheckoutPayment,
} from "../model/checkout-attempt";
import { rubles } from "../model/tariff";
import type { BillingScope } from "../model/use-billing-balance";
import { paymentKey, paymentsKey } from "../model/use-billing-payments";
import { BillingDialog } from "./billing-dialog";
import { RequestDialog, type InvoiceForm } from "./request-dialog";

const paymentProviders = [
  "yookassa",
  "robokassa",
] as const satisfies readonly BillingProvider[];

export function PaymentDialog({
  scope,
  value,
  availableProviders,
  invoiceForm,
  onPayment,
  onClose,
}: {
  scope: BillingScope;
  value: BillingQuote;
  availableProviders: BillingProviderAvailability;
  invoiceForm: InvoiceForm;
  onPayment: (id: string) => void;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("billing");
  const [invoice, setInvoice] = useState(false);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (provider: BillingProvider) => {
      const selection = {
        contacts: value.contacts,
        duration_days: value.duration_days,
      };
      const requestId = getCheckoutRequestId(scope, selection, provider);
      const payment = await startBillingPayment(scope.workspaceId, {
        ...selection,
        provider,
        request_id: requestId,
      });
      if (payment.provider !== provider)
        throw new Error("Unexpected payment provider");
      rememberCheckoutPayment(scope, payment, requestId);
      return payment;
    },
  });

  const attemptedProvider = mutation.variables;

  function pay(provider: BillingProvider) {
    if (!availableProviders[provider] || mutation.isPending) return;
    mutation.mutate(provider, {
      onSuccess: (payment) => {
        queryClient.setQueryData(paymentKey(scope, payment.id), payment);
        void queryClient.invalidateQueries({ queryKey: paymentsKey(scope) });
        const url = checkoutUrl(provider, payment.checkout_url);
        if (
          payment.status === "pending" &&
          url &&
          payment.amount_kopecks === value.amount_kopecks
        ) {
          window.location.assign(url);
        } else {
          onPayment(payment.id);
        }
      },
    });
  }

  if (invoice) {
    return (
      <RequestDialog
        form={invoiceForm}
        kind="invoice"
        onBack={() => {
          invoiceForm.onClearError();
          setInvoice(false);
        }}
        onClose={() => {
          invoiceForm.onClearError();
          onClose();
        }}
      />
    );
  }

  return (
    <BillingDialog
      busy={mutation.isPending}
      description={`${value.contacts.toLocaleString(i18n.resolvedLanguage)} ${t("units.contacts", { count: value.contacts })} — ${rubles(value.amount_kopecks / 100, i18n.resolvedLanguage ?? "ru")}`}
      onClose={onClose}
      title={t("paymentMethod.title")}
    >
      <div className="mt-5 space-y-3">
        {paymentProviders.map((provider) => {
          const disabled = !availableProviders[provider] || mutation.isPending;
          return (
            <button
              aria-label={t(`paymentMethod.providers.${provider}.name`)}
              className={cn(
                "relative grid w-full grid-cols-[100px_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 border-transparent bg-subtle px-4 py-8 text-left focus-visible:outline-2 focus-visible:outline-brand",
                disabled
                  ? "cursor-not-allowed"
                  : "cursor-pointer hover:border-brand-20",
                !availableProviders[provider] && "opacity-65",
              )}
              disabled={disabled}
              key={provider}
              onClick={() => pay(provider)}
              type="button"
            >
              {provider === "yookassa" ? (
                <span className="grid h-10 w-[100px] items-center">
                  <img
                    alt=""
                    className="block w-full dark:hidden"
                    src={yookassaLight}
                  />
                  <img
                    alt=""
                    className="hidden w-full dark:block"
                    src={yookassaDark}
                  />
                </span>
              ) : (
                <img
                  alt=""
                  className="h-10 w-[100px] shrink-0 object-contain object-left dark:brightness-0 dark:invert"
                  src={robokassa}
                />
              )}
              <span className="min-w-0 space-y-1.5">
                <span className="block text-base font-bold">
                  {t(`paymentMethod.providers.${provider}.name`)}
                </span>
                <span className="inline-block rounded-full bg-info-soft px-2.5 py-1 text-xs text-ink">
                  {t(`paymentMethod.providers.${provider}.description`)}
                </span>
              </span>
              {mutation.isPending && attemptedProvider === provider && (
                <Loader2
                  aria-label={t("paymentMethod.loading")}
                  className="absolute top-3 right-3 size-4 animate-spin motion-reduce:animate-none"
                  role="status"
                />
              )}
            </button>
          );
        })}
      </div>
      {mutation.isError && (
        <div
          className="mt-3 flex flex-wrap items-center gap-2 text-sm text-danger"
          role="alert"
        >
          {t("paymentMethod.error")}
          {attemptedProvider && (
            <Button
              disabled={!availableProviders[attemptedProvider]}
              onClick={() => pay(attemptedProvider)}
              size="sm"
              variant="ghost"
            >
              {t("actions.retry")}
            </Button>
          )}
        </div>
      )}
      <Button
        className="mt-4 min-h-7 gap-1 px-0 text-xs text-brand-strong"
        disabled={mutation.isPending}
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
