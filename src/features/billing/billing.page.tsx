import { useMutation } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { z } from "zod";

import {
  useAuth,
  type SessionUser,
  type WorkspaceMembership,
} from "@/features/auth";
import { Button } from "@/shared/ui/button";

import {
  getPackageQuote,
  type BillingQuote,
  type PackageSelection,
} from "./api/billing-api";
import { calculatePackage, currentDay, type Period } from "./model/tariff";
import {
  useBillingBalance,
  useGrantBillingTrial,
} from "./model/use-billing-balance";
import { useBillingTime } from "./model/use-billing-time";
import { useBillingPayments } from "./model/use-billing-payments";
import {
  isInvoiceRequestConflict,
  useInvoiceRequest,
} from "./model/use-invoice-request";
import { BalanceCard } from "./ui/balance-card";
import { BillingDialog } from "./ui/billing-dialog";
import { HelpBanner } from "./ui/help-banner";
import { InvoiceRequestNotice } from "./ui/invoice-request-notice";
import { PaymentDialog } from "./ui/payment-dialog";
import { PaymentHistory } from "./ui/payment-history";
import { PaymentStatusDialog } from "./ui/payment-status-dialog";
import { PricingDialog } from "./ui/pricing-dialog";
import { RequestDialog } from "./ui/request-dialog";
import { TariffBuilder } from "./ui/tariff-builder";

type BillingDialogState =
  | { kind: "pricing" }
  | { kind: "help" }
  | { kind: "payment"; quote: BillingQuote }
  | { kind: "status"; paymentId: string };

function BillingScreen({
  user,
  workspace,
  returnPaymentId,
  robokassaReturnedFailed,
  onDismissReturn,
}: {
  user: SessionUser;
  workspace: WorkspaceMembership;
  returnPaymentId: string | null;
  robokassaReturnedFailed: boolean;
  onDismissReturn: () => void;
}) {
  const { t } = useTranslation("billing");
  const { id: workspaceId, timezone, role } = workspace;
  const scope = { userId: user.id, workspaceId };
  const canManage =
    !user.impersonation && (role === "owner" || role === "admin");
  const [contacts, setContacts] = useState("300");
  const [period, setPeriod] = useState<Period>(30);
  const [dialog, setDialog] = useState<BillingDialogState | null>(null);
  const [invoiceNotice, setInvoiceNotice] = useState<string | null>(null);
  const dismissInvoiceNotice = useCallback(() => setInvoiceNotice(null), []);
  const invoiceRequest = useInvoiceRequest(workspaceId);
  const balance = useBillingBalance(workspaceId);
  const history = useBillingPayments(scope);
  const trial = useGrantBillingTrial(scope);
  const quote = useMutation({
    mutationFn: ({
      selection,
    }: {
      selection: PackageSelection;
      balanceDeadline: string | null;
    }) => getPackageQuote(workspaceId, selection),
  });
  const contactsExpiresAt = balance.data?.contacts_expires_at ?? null;
  const activeDeadline = contactsExpiresAt ? Date.parse(contactsExpiresAt) : 0;
  const now = useBillingTime(activeDeadline);
  const calculation = calculatePackage(
    contacts,
    period,
    currentDay(timezone, new Date(Math.max(now, activeDeadline))),
  );
  const quoted = quote.data;
  const validQuote =
    calculation &&
    quoted?.contacts === calculation.contacts &&
    quoted.duration_days === period &&
    quote.variables?.balanceDeadline === contactsExpiresAt
      ? quoted
      : null;
  const visibleCalculation = validQuote
    ? {
        contacts: validQuote.contacts,
        period: validQuote.duration_days,
        unitPrice: validQuote.unit_price_kopecks / 100,
        contactsCost: validQuote.contacts_cost_kopecks / 100,
        extensionFee: validQuote.extension_fee_kopecks / 100,
        amount: validQuote.amount_kopecks / 100,
        expires: currentDay(timezone, new Date(validQuote.contacts_expires_at)),
      }
    : calculation;
  const availableProviders = {
    yookassa: canManage && !!balance.data?.yookassa_available,
    robokassa: canManage && !!balance.data?.robokassa_available,
  };
  const statusPaymentId =
    dialog?.kind === "status"
      ? dialog.paymentId
      : !dialog
        ? returnPaymentId
        : null;

  function getQuote() {
    if (!canManage || !calculation || quote.isPending) return;
    quote.mutate(
      {
        selection: { contacts: calculation.contacts, duration_days: period },
        balanceDeadline: contactsExpiresAt,
      },
      {
        onSuccess: (value) =>
          setDialog((current) => current ?? { kind: "payment", quote: value }),
      },
    );
  }

  return (
    <div className="min-h-full bg-page text-ink">
      {invoiceNotice && (
        <InvoiceRequestNotice
          key={invoiceNotice}
          onDismiss={dismissInvoiceNotice}
        />
      )}
      <header className="border-b border-line px-4 py-5 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <h1 className="text-2xl font-bold">{t("page.title")}</h1>
        </div>
      </header>
      <div className="mx-auto w-full max-w-[868px] space-y-12 px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,450px)_minmax(0,350px)]">
          <TariffBuilder
            calculation={visibleCalculation}
            canBuy={canManage}
            contacts={contacts}
            onBuy={getQuote}
            onContacts={(value) => {
              quote.reset();
              setContacts(value);
            }}
            onPeriod={(value) => {
              quote.reset();
              setPeriod(value);
            }}
            onPricing={() => setDialog({ kind: "pricing" })}
            period={period}
            quoteFailed={quote.isError}
            quoting={quote.isPending}
          />
          <div className="flex min-w-0 flex-col gap-3">
            <BalanceCard
              balance={balance.data}
              canGrantTrial={canManage}
              failed={balance.isError}
              grantingTrial={trial.isPending}
              loading={balance.isPending}
              now={now}
              onGrantTrial={() => trial.mutate()}
              onRetry={() => void balance.refetch()}
              timezone={timezone}
              trialFailed={trial.isError}
            />
            <HelpBanner onOpen={() => setDialog({ kind: "help" })} />
          </div>
        </div>
        <PaymentHistory
          failed={history.isError}
          hasMore={history.hasNextPage}
          loading={history.isPending}
          loadingMore={history.isFetchingNextPage}
          onMore={() => void history.fetchNextPage()}
          onPayment={(paymentId) => setDialog({ kind: "status", paymentId })}
          onRetry={() => void history.refetch()}
          payments={history.data?.pages.flat() ?? []}
          timezone={timezone}
        />
      </div>
      {dialog?.kind === "pricing" && (
        <PricingDialog
          onClose={() => setDialog(null)}
          onHelp={() => setDialog({ kind: "help" })}
        />
      )}
      {dialog?.kind === "help" && (
        <RequestDialog kind="help" onClose={() => setDialog(null)} />
      )}
      {dialog?.kind === "payment" && (
        <PaymentDialog
          availableProviders={availableProviders}
          invoiceForm={{
            canSubmit: canManage,
            submitting: invoiceRequest.isPending,
            error: invoiceRequest.isError
              ? isInvoiceRequestConflict(invoiceRequest.error)
                ? "conflict"
                : "failed"
              : null,
            onClearError: () => {
              if (invoiceRequest.isError) invoiceRequest.reset();
            },
            onSubmit: ({ email, phone, telegram }) => {
              if (!canManage || invoiceRequest.isPending) return;
              invoiceRequest.mutate(
                {
                  contacts: dialog.quote.contacts,
                  duration_days: dialog.quote.duration_days,
                  email,
                  phone,
                  telegram: telegram || null,
                },
                {
                  onSuccess: ({ id }) => {
                    setDialog(null);
                    setInvoiceNotice(id);
                  },
                },
              );
            },
          }}
          onClose={() => setDialog(null)}
          onPayment={(paymentId) => setDialog({ kind: "status", paymentId })}
          scope={scope}
          value={dialog.quote}
        />
      )}
      {statusPaymentId && (
        <PaymentStatusDialog
          balanceCheckedAt={balance.dataUpdatedAt}
          availableProviders={availableProviders}
          contactsExpiresAt={contactsExpiresAt}
          key={statusPaymentId}
          onClose={() => {
            setDialog(null);
            if (returnPaymentId) onDismissReturn();
          }}
          paymentId={statusPaymentId}
          robokassaReturnedFailed={
            statusPaymentId === returnPaymentId && robokassaReturnedFailed
          }
          scope={scope}
          timezone={timezone}
        />
      )}
    </div>
  );
}

export function Component() {
  const { t } = useTranslation("billing");
  const { user, workspaceId, workspaces, selectWorkspace } = useAuth();
  const [params, setParams] = useSearchParams();
  const workspace = workspaces.find((item) => item.id === workspaceId);
  const hasPaymentReturn = params.has("payment");
  const robokassaReturnedFailed = params.get("robokassa_return") === "failed";
  const returnPayment = z.uuid().safeParse(params.get("payment")).data;
  const returnWorkspace = z.uuid().safeParse(params.get("workspace")).data;
  const matchesActiveWorkspace =
    !!returnWorkspace && returnWorkspace === workspaceId;
  const targetWorkspace = returnPayment
    ? workspaces.find((item) => item.id === returnWorkspace)
    : undefined;

  function dismissReturn() {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete("payment");
        next.delete("workspace");
        next.delete("robokassa_return");
        return next;
      },
      { replace: true },
    );
  }

  if (!workspace || !user) return null;

  return (
    <>
      <BillingScreen
        key={`${user.id}:${workspace.id}`}
        onDismissReturn={dismissReturn}
        returnPaymentId={
          matchesActiveWorkspace ? (returnPayment ?? null) : null
        }
        robokassaReturnedFailed={robokassaReturnedFailed}
        user={user}
        workspace={workspace}
      />
      {hasPaymentReturn && (!returnPayment || !matchesActiveWorkspace) && (
        <BillingDialog
          description={
            targetWorkspace
              ? t("returnWorkspace.different", {
                  workspace: targetWorkspace.name,
                })
              : t("returnWorkspace.unavailable")
          }
          onClose={dismissReturn}
          title={t("returnWorkspace.title")}
        >
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <Button onClick={dismissReturn} variant="outline">
              {t("actions.close")}
            </Button>
            {targetWorkspace && (
              <Button onClick={() => selectWorkspace(targetWorkspace.id)}>
                {t("returnWorkspace.switch")}
              </Button>
            )}
          </div>
        </BillingDialog>
      )}
    </>
  );
}
