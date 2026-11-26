import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

import { useAuth } from "@/features/auth";
import { Badge } from "@/shared/ui/badge";
import {
  balanceStates,
  calculatePackage,
  currentDay,
  historyStates,
  initialBalance,
  initialPayments,
  paymentResults,
  type BalanceState,
  type BillingDialog as DialogState,
  type HistoryState,
  type PaymentMethod,
  type PaymentResult,
  type Period,
  type PreviewPayment,
} from "./model/preview";
import { BalanceCard } from "./ui/balance-card";
import { HelpBanner } from "./ui/help-banner";
import { PaymentDialog } from "./ui/payment-dialog";
import { PaymentHistory } from "./ui/payment-history";
import { PaymentResultDialog } from "./ui/payment-result-dialog";
import { PreviewControls } from "./ui/preview-controls";
import { PricingDialog } from "./ui/pricing-dialog";
import { ReceiptDialog } from "./ui/receipt-dialog";
import { RequestDialog } from "./ui/request-dialog";
import { TariffBuilder } from "./ui/tariff-builder";

function BillingScreen({
  balanceState,
  historyState,
  outcome,
  formError,
  timezone,
  onStateChange,
  onReset,
}: {
  balanceState: BalanceState;
  historyState: HistoryState;
  outcome: PaymentResult;
  formError: boolean;
  timezone: string;
  onStateChange: (name: string, value: string) => void;
  onReset: () => void;
}) {
  const { t } = useTranslation("billingPreview");
  const [today] = useState(() => currentDay(timezone));
  const [balance, setBalance] = useState(() =>
    initialBalance(balanceState, today),
  );
  const [payments, setPayments] = useState(() => initialPayments(today));
  const [contacts, setContacts] = useState("300");
  const [period, setPeriod] = useState<Period>(30);
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const paused = balance.expires < today || balance.count <= 0;
  const baseDay =
    balance.expires > today && balance.count > 0 ? balance.expires : today;
  const calculation = calculatePackage(contacts, period, baseDay);

  function pay(method: PaymentMethod) {
    if (dialog?.kind !== "payment") return;
    const selected = dialog.package;
    const payment: PreviewPayment = {
      id: `preview-${method}-${crypto.randomUUID()}`,
      date: today,
      contacts: selected.contacts,
      amount: selected.amount,
      period: selected.period,
      expires: selected.expires,
      status:
        outcome === "success"
          ? "paid"
          : outcome === "pending"
            ? "processing"
            : "canceled",
    };
    setPayments((current) => [payment, ...current]);
    if (historyState !== "list") onStateChange("history", "list");
    if (outcome === "success") {
      setBalance((current) => ({
        count: (paused ? 0 : current.count) + selected.contacts,
        total: (paused ? 0 : current.total) + selected.contacts,
        expires: selected.expires,
        trial: false,
      }));
    }
    setDialog({ kind: "result", package: selected, result: outcome });
  }

  return (
    <div className="min-h-full bg-page text-ink">
      <header className="border-b border-line px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-[820px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">{t("page.title")}</h1>
            <Badge className="font-medium" tone="neutral">
              {t("preview.label")}
            </Badge>
          </div>
          <PreviewControls
            balance={balanceState}
            formError={formError}
            history={historyState}
            onBalance={(value) => onStateChange("balance", value)}
            onFormError={(value) =>
              onStateChange("form", value ? "error" : "success")
            }
            onHistory={(value) => onStateChange("history", value)}
            onOutcome={(value) => onStateChange("outcome", value)}
            onReset={onReset}
            onShowOutcome={() =>
              setDialog({
                kind: "result",
                package: calculation ?? calculatePackage("300", 30, today)!,
                result: outcome,
              })
            }
            outcome={outcome}
          />
        </div>
      </header>
      <div className="mx-auto w-full max-w-[868px] space-y-12 px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
        <div className="space-y-5">
          <p className="text-xs text-muted">{t("preview.notice")}</p>
          {paused && (
            <div
              className="flex items-center gap-3 rounded-2xl border border-danger/25 bg-danger-soft p-4 text-danger"
              role="status"
            >
              <AlertTriangle aria-hidden="true" className="size-5 shrink-0" />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold">
                  {t("agentsPaused.title")}
                </p>
                <p className="text-sm leading-5">
                  {t("agentsPaused.description")}
                </p>
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,450px)_minmax(0,350px)]">
            <TariffBuilder
              calculation={calculation}
              contacts={contacts}
              onBuy={() =>
                calculation &&
                setDialog({ kind: "payment", package: calculation })
              }
              onContacts={setContacts}
              onPeriod={setPeriod}
              onPricing={() => setDialog({ kind: "pricing" })}
              period={period}
            />
            <div className="flex min-w-0 flex-col gap-3">
              <BalanceCard balance={balance} today={today} />
              <HelpBanner onOpen={() => setDialog({ kind: "help" })} />
            </div>
          </div>
        </div>
        <PaymentHistory
          onReceipt={(payment) => setDialog({ kind: "receipt", payment })}
          onRetry={() => onStateChange("history", "list")}
          payments={payments}
          state={historyState}
        />
      </div>
      {dialog?.kind === "pricing" && (
        <PricingDialog
          onClose={() => setDialog(null)}
          onHelp={() => setDialog({ kind: "help" })}
        />
      )}
      {dialog?.kind === "help" && (
        <RequestDialog
          fail={formError}
          kind="help"
          onClose={() => setDialog(null)}
        />
      )}
      {dialog?.kind === "payment" && (
        <PaymentDialog
          failRequest={formError}
          onClose={() => setDialog(null)}
          onPay={pay}
          value={dialog.package}
        />
      )}
      {dialog?.kind === "result" && (
        <PaymentResultDialog
          onClose={() => setDialog(null)}
          result={dialog.result}
          value={dialog.package}
        />
      )}
      {dialog?.kind === "receipt" && (
        <ReceiptDialog
          onClose={() => setDialog(null)}
          payment={dialog.payment}
        />
      )}
    </div>
  );
}

export function Component() {
  const { user, workspaceId, workspaces } = useAuth();
  const [params, setParams] = useSearchParams();
  const [reset, setReset] = useState(0);
  const balance =
    balanceStates.find((value) => value === params.get("balance")) ?? "active";
  const history =
    historyStates.find((value) => value === params.get("history")) ?? "list";
  const outcome =
    paymentResults.find((value) => value === params.get("outcome")) ??
    "success";
  const timezone =
    workspaces.find((workspace) => workspace.id === workspaceId)?.timezone ??
    "Europe/Samara";
  return (
    <BillingScreen
      balanceState={balance}
      formError={params.get("form") === "error"}
      historyState={history}
      key={`${user?.id}:${workspaceId}:${balance}:${reset}`}
      onReset={() => {
        setParams({});
        setReset((count) => count + 1);
      }}
      onStateChange={(name, value) =>
        setParams((current) => {
          const next = new URLSearchParams(current);
          next.set(name, value);
          return next;
        })
      }
      outcome={outcome}
      timezone={timezone}
    />
  );
}
