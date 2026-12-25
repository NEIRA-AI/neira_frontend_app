import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import type { BillingProviderAvailability } from "../api/billing-api";
import paymentError from "../assets/payment-error.png";
import paymentSuccess from "../assets/payment-success.png";
import { checkoutUrl, clearCompletedCheckout } from "../model/checkout-attempt";
import { currentDay, formatDate, rubles } from "../model/tariff";
import { balanceKey, type BillingScope } from "../model/use-billing-balance";
import {
  isUnsettled,
  paymentsKey,
  useBillingPayment,
} from "../model/use-billing-payments";
import { BillingDialog } from "./billing-dialog";

export function PaymentStatusDialog({
  scope,
  paymentId,
  contactsExpiresAt,
  balanceCheckedAt,
  timezone,
  availableProviders,
  robokassaReturnedFailed,
  onClose,
}: {
  scope: BillingScope;
  paymentId: string;
  contactsExpiresAt: string | null;
  balanceCheckedAt: number;
  timezone: string;
  availableProviders: BillingProviderAvailability;
  robokassaReturnedFailed: boolean;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("billing");
  const locale = i18n.resolvedLanguage ?? "ru";
  const queryClient = useQueryClient();
  const payment = useBillingPayment(scope, paymentId);
  const value = payment.data;
  const { userId, workspaceId } = scope;
  const status = value?.status;
  const url =
    value?.status === "pending" &&
    value.provider !== "invoice" &&
    availableProviders[value.provider]
      ? checkoutUrl(value.provider, value.checkout_url)
      : null;
  const state = status ?? (payment.isError ? "loadError" : "loading");
  const providerName = value
    ? t(`paymentMethod.providers.${value.provider}.name`)
    : "";
  const incompleteRobokassa =
    robokassaReturnedFailed &&
    value?.provider === "robokassa" &&
    status === "pending";
  const description = incompleteRobokassa
    ? t("paymentStatus.robokassaIncomplete")
    : t(`paymentStatus.${state}.description`, { provider: providerName });
  const isFinal = status === "succeeded" || status === "canceled";

  useEffect(() => {
    if (!value || (value.status !== "succeeded" && value.status !== "canceled"))
      return;
    clearCompletedCheckout({ userId, workspaceId }, value);
  }, [userId, value, workspaceId]);

  useEffect(() => {
    if (!status || isUnsettled(status)) return;
    const target = { userId, workspaceId };
    if (status === "succeeded")
      void queryClient.invalidateQueries({ queryKey: balanceKey(target) });
    void queryClient.invalidateQueries({ queryKey: paymentsKey(target) });
  }, [queryClient, status, userId, workspaceId]);

  return (
    <BillingDialog
      description={description}
      onClose={onClose}
      title={t(`paymentStatus.${state}.title`)}
      visual={
        state === "loading" ||
        state === "pending" ||
        state === "waiting_for_capture" ? (
          <Loader2
            aria-hidden="true"
            className="size-[60px] animate-spin text-brand motion-reduce:animate-none"
          />
        ) : (
          <img
            alt=""
            className="h-[120px] w-32 object-contain"
            src={state === "succeeded" ? paymentSuccess : paymentError}
          />
        )
      }
    >
      {value && (
        <div className="mt-7 space-y-3">
          <h3 className="text-base font-semibold">
            {t("paymentStatus.details.title")}
          </h3>
          <dl className="divide-y divide-line rounded-xl bg-subtle px-5 py-2">
            {[
              [t("paymentStatus.details.provider"), providerName],
              [
                t("paymentStatus.details.amount"),
                rubles(value.amount_kopecks / 100, locale),
              ],
              [
                t("paymentStatus.details.contacts"),
                value.contacts.toLocaleString(locale),
              ],
              ...(value.provider === "invoice" && value.confirmed_at
                ? [
                    [
                      t("paymentStatus.details.paidOn"),
                      formatDate(
                        currentDay(timezone, new Date(value.confirmed_at)),
                        locale,
                      ),
                    ],
                    [
                      t("paymentStatus.details.duration"),
                      t("units.days", { count: value.duration_days }),
                    ],
                  ]
                : []),
              ...(status === "succeeded" &&
              contactsExpiresAt &&
              balanceCheckedAt >= payment.dataUpdatedAt
                ? [
                    [
                      t("paymentStatus.details.validUntil"),
                      formatDate(
                        currentDay(timezone, new Date(contactsExpiresAt)),
                        locale,
                      ),
                    ],
                  ]
                : []),
            ].map(([label, detail]) => (
              <div
                className="flex items-center justify-between gap-3 py-3"
                key={label}
              >
                <dt className="text-sm text-muted-strong">{label}</dt>
                <dd className="text-right text-base font-semibold tabular-nums">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
          {payment.isError && (
            <p className="text-sm text-danger" role="alert">
              {t("paymentStatus.loadError.description")}
            </p>
          )}
        </div>
      )}
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {url && (
          <Button asChild className="min-h-12 w-full max-w-[306px]">
            <a href={url}>{t("paymentStatus.continue")}</a>
          </Button>
        )}
        {(payment.isError || (status && isUnsettled(status))) && (
          <Button
            className="min-h-10"
            disabled={payment.isFetching}
            onClick={() => void payment.refetch()}
            variant="outline"
          >
            {t("paymentStatus.refresh")}
          </Button>
        )}
        <Button
          className={isFinal ? "min-h-12 w-full max-w-[306px]" : "min-h-10"}
          onClick={onClose}
          variant={url ? "ghost" : "primary"}
        >
          {t("actions.close")}
        </Button>
      </div>
    </BillingDialog>
  );
}
