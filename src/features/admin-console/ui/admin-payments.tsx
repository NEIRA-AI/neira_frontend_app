import { useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Card } from "@/shared/ui/card";

import type { AdminBillingInvoice } from "../api/admin-billing-api";
import type { BillingAccess } from "../model/use-admin-billing";
import { AccountDrawer } from "./payments/account-drawer";
import { AccountList } from "./payments/account-list";
import { InvoiceList } from "./payments/invoice-list";
import { MovementList } from "./payments/movement-list";

const tabs = ["accounts", "invoices", "movements"] as const;

export function AdminPayments(scope: BillingAccess) {
  const { t } = useTranslation("adminConsole");
  const [tab, setTab] = useState<(typeof tabs)[number]>("accounts");
  const [selection, setSelection] = useState<{
    workspaceId: string;
    invoice?: AdminBillingInvoice;
  } | null>(null);
  function showAccount(workspaceId: string) {
    setSelection({ workspaceId });
  }
  return (
    <Card className="min-w-0 space-y-5 p-4 sm:p-6">
      <h2 className="text-xl font-semibold">{t("navigation.payments")}</h2>
      <div
        role="group"
        aria-label={t("navigation.payments")}
        className="flex flex-wrap justify-between gap-x-1 border-b border-line sm:justify-start sm:gap-x-6"
      >
        {tabs.map((name) => (
          <button
            type="button"
            aria-label={t(`payments.tabs.${name}`)}
            aria-pressed={name === tab}
            key={name}
            onClick={() => setTab(name)}
            className={cn(
              "-mb-px min-h-11 cursor-pointer border-b-2 px-1 text-sm font-semibold transition-colors focus-visible:rounded-t-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              tab === name
                ? "border-brand text-ink"
                : "border-transparent text-muted hover:text-ink",
            )}
          >
            <span className="sm:hidden">{t(`payments.shortTabs.${name}`)}</span>
            <span className="hidden sm:inline">
              {t(`payments.tabs.${name}`)}
            </span>
          </button>
        ))}
      </div>
      {tab === "accounts" && (
        <AccountList scope={scope} onAccount={showAccount} />
      )}
      {tab === "invoices" && (
        <InvoiceList
          scope={scope}
          onPay={(invoice) =>
            setSelection({ workspaceId: invoice.workspace_id, invoice })
          }
          onAccount={showAccount}
        />
      )}
      {tab === "movements" && <MovementList scope={scope} />}
      {selection && (
        <AccountDrawer
          key={selection.workspaceId}
          scope={scope}
          {...selection}
          onClose={() => setSelection(null)}
        />
      )}
    </Card>
  );
}
