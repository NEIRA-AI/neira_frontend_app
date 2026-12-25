import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";

import type { AdminBillingAccount } from "../../api/admin-billing-api";
import { useAccounts, type BillingAccess } from "../../model/use-admin-billing";
import { dateTime } from "./formatting";
import { headClass, Results, rowClass, SearchBar } from "./list-controls";

const tones = {
  active: "success",
  trial: "brandSoft",
  expired: "danger",
  depleted: "warning",
  empty: "neutral",
} as const;
const columns =
  "sm:grid-cols-[minmax(0,2.4fr)_minmax(6rem,1fr)_minmax(6rem,1fr)_7rem_1rem]";

export function AccountStatus({
  status,
}: {
  status: AdminBillingAccount["status"];
}) {
  const { t } = useTranslation("adminConsole");
  return (
    <Badge tone={tones[status]}>{t(`payments.accountStatus.${status}`)}</Badge>
  );
}

function WorkspaceIdentity({ account }: { account: AdminBillingAccount }) {
  const { t } = useTranslation("adminConsole");
  const matches = account.matching_members;
  const ownerMatched = matches.some((member) => member.role === "owner");
  const remaining = account.matching_member_count - matches.length;
  return (
    <span className="contents sm:grid sm:min-w-0 sm:gap-1">
      <span className="grid min-w-0 gap-1">
        <span className="truncate font-semibold" title={account.name}>
          {account.name}
        </span>
        <span
          className="font-mono text-xs text-muted"
          title={account.workspace_id}
        >
          ID {account.workspace_id.slice(0, 8)}
        </span>
      </span>
      <span className="col-span-3 row-start-2 grid min-w-0 gap-1 text-xs wrap-anywhere text-muted sm:col-auto sm:row-auto">
        <span className={cn(ownerMatched && "font-medium text-brand-strong")}>
          {t("payments.role.owner")} · {account.owner_email}
        </span>
        {matches.map(({ email, role }) =>
          role !== "owner" ? (
            <span key={email} className="font-medium text-brand-strong">
              {t(`payments.role.${role}`)} · {email}
            </span>
          ) : null,
        )}
        {remaining > 0 && (
          <span>{t("payments.moreMatches", { count: remaining })}</span>
        )}
      </span>
    </span>
  );
}

export function AccountList({
  scope,
  onAccount,
}: {
  scope: BillingAccess;
  onAccount: (id: string) => void;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);
  const query = useAccounts(scope, search, offset);
  return (
    <div className="space-y-4">
      <SearchBar
        placeholder={t("payments.workspaceSearch")}
        onSearch={(value) => {
          if (value !== search) {
            setSearch(value);
            setOffset(0);
          }
        }}
        onRefresh={() => void query.refetch()}
        fetching={query.isFetching}
      />
      <Results
        query={query}
        empty={t(search ? "payments.empty" : "payments.noAccounts")}
        offset={offset}
        onOffset={setOffset}
      >
        {(rows) => (
          <>
            <div className={cn(headClass, columns)}>
              <span>{t("payments.account")}</span>
              <span>{t("payments.balance")}</span>
              <span>{t("payments.expires")}</span>
              <span>{t("payments.status")}</span>
            </div>
            {rows.map((account) => (
              <button
                key={account.workspace_id}
                type="button"
                className={cn(
                  rowClass,
                  "grid-cols-[minmax(0,1fr)_auto_1rem]",
                  columns,
                )}
                onClick={() => onAccount(account.workspace_id)}
              >
                <WorkspaceIdentity account={account} />
                <span className="col-start-1 row-start-3 text-sm font-semibold wrap-anywhere tabular-nums sm:col-auto sm:row-auto">
                  {account.contacts_balance.toLocaleString(locale)}
                  {account.period_contacts_granted > 0 && (
                    <span className="font-normal text-muted">
                      {" "}
                      / {account.period_contacts_granted.toLocaleString(locale)}
                    </span>
                  )}
                  <span className="ml-1 font-normal text-muted sm:hidden">
                    {t("payments.units")}
                  </span>
                </span>
                <span
                  title={account.timezone}
                  className="col-span-2 row-start-3 text-xs text-muted tabular-nums sm:col-auto sm:row-auto sm:text-sm"
                >
                  {dateTime(
                    account.contacts_expires_at,
                    locale,
                    account.timezone,
                  )}
                </span>
                <span className="col-start-2 row-start-1 sm:col-auto sm:row-auto">
                  <AccountStatus status={account.status} />
                </span>
                <ChevronRight
                  className="col-start-3 row-start-1 size-4 text-muted sm:col-auto sm:row-auto"
                  aria-hidden="true"
                />
              </button>
            ))}
          </>
        )}
      </Results>
    </div>
  );
}
