import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/features/auth";

import {
  calculatePackage,
  currentDay,
  type Package,
  type Period,
} from "./model/tariff";
import { BalanceCard } from "./ui/balance-card";
import { HelpBanner } from "./ui/help-banner";
import { PaymentDialog } from "./ui/payment-dialog";
import { PaymentHistory } from "./ui/payment-history";
import { PricingDialog } from "./ui/pricing-dialog";
import { RequestDialog } from "./ui/request-dialog";
import { TariffBuilder } from "./ui/tariff-builder";

type BillingDialogState =
  | { kind: "pricing" }
  | { kind: "help" }
  | { kind: "payment"; package: Package };

function BillingScreen({ timezone }: { timezone: string }) {
  const { t } = useTranslation("billing");
  const [contacts, setContacts] = useState("300");
  const [period, setPeriod] = useState<Period>(30);
  const [dialog, setDialog] = useState<BillingDialogState | null>(null);
  const calculation = calculatePackage(contacts, period, currentDay(timezone));

  return (
    <div className="min-h-full bg-page text-ink">
      <header className="border-b border-line px-4 py-5 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <h1 className="text-2xl font-bold">{t("page.title")}</h1>
        </div>
      </header>
      <div className="mx-auto w-full max-w-[868px] space-y-12 px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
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
            <BalanceCard />
            <HelpBanner onOpen={() => setDialog({ kind: "help" })} />
          </div>
        </div>
        <PaymentHistory />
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
        <PaymentDialog onClose={() => setDialog(null)} value={dialog.package} />
      )}
    </div>
  );
}

export function Component() {
  const { user, workspaceId, workspaces } = useAuth();
  const timezone =
    workspaces.find((workspace) => workspace.id === workspaceId)?.timezone ??
    "Europe/Samara";
  return (
    <BillingScreen key={`${user?.id}:${workspaceId}`} timezone={timezone} />
  );
}
