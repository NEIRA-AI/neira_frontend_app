import {
  CalendarClock,
  ChevronDown,
  CircleHelp,
  Copy,
  CreditCard,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { SideDrawer } from "@/shared/ui/side-drawer";

import {
  billingError,
  type AdminBillingDetail,
  type AdminBillingInvoice,
  type AdminBillingOperation,
} from "../../api/admin-billing-api";
import {
  useAccount,
  useApplyOperation,
  type BillingAccess,
} from "../../model/use-admin-billing";
import { AccountStatus } from "./account-list";
import { dateTime, supportsTimeZone } from "./formatting";
import { LoadState } from "./list-controls";
import { MovementList } from "./movement-list";
import { OperationForm } from "./operation-form";

type Action = AdminBillingOperation["action"];
const actions = [
  { name: "grant", icon: Plus },
  { name: "payment", icon: CreditCard },
  { name: "expiry", icon: CalendarClock },
  { name: "restore", icon: RotateCcw },
  { name: "debit", icon: Minus },
] as const;

function WorkspaceMembers({
  members,
}: {
  members: AdminBillingDetail["members"];
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const [search, setSearch] = useState("");
  const searchable = members.length > 8;
  const query = searchable ? search.trim().toLowerCase() : "";
  const visible = query
    ? members.filter(({ email }) => email.toLowerCase().includes(query))
    : members;

  return (
    <details className="group">
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded text-sm font-medium outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
        {t("payments.members")}
        <span className="text-muted tabular-nums">
          {members.length.toLocaleString(i18n.resolvedLanguage)}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-muted transition-transform group-open:rotate-180"
        />
      </summary>
      {searchable && (
        <Input
          type="search"
          autoComplete="off"
          value={search}
          onChange={(event) => setSearch(event.currentTarget.value)}
          aria-label={t("payments.memberSearch")}
          placeholder={t("payments.memberSearch")}
          className="my-2 min-h-10"
        />
      )}
      {visible.length ? (
        <ul
          className="max-h-56 divide-y divide-line overflow-y-auto rounded text-sm focus-visible:outline-2 focus-visible:outline-brand"
          aria-label={t("payments.members")}
          tabIndex={visible.length > 5 ? 0 : undefined}
        >
          {visible.map(({ email, role }) => (
            <li
              key={email}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 pr-2"
            >
              <span className="wrap-anywhere">{email}</span>
              <span className="text-xs text-muted">
                {t(`payments.role.${role}`)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-2 text-sm text-muted" role="status">
          {t("payments.empty")}
        </p>
      )}
    </details>
  );
}

function AccountSummary({
  account,
  onAction,
}: {
  account: AdminBillingDetail;
  onAction: (action: Action) => void;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  const [showReserve, setShowReserve] = useState(false);
  const balance = account.contacts_balance;
  const period = account.period_contacts_granted;
  const available = balance - account.reserved;
  const recent = account.restorations[0];
  const expires = dateTime(
    account.contacts_expires_at,
    locale,
    account.timezone,
  );
  const inactive = {
    expiry: !period,
    grant: false,
    payment: false,
    debit: available <= 0,
    restore: !recent,
  };
  const totals = [
    [t("payments.totalGranted"), account.total_granted],
    [t("payments.totalSpent"), account.total_spent],
    [t("payments.totalExpired"), account.total_expired],
  ] as const;

  async function copyId() {
    try {
      await navigator.clipboard.writeText(account.workspace_id);
      toast.success(t("payments.copied"));
    } catch {
      toast.error(t("payments.copyFailed"));
    }
  }
  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-1">
          <span className="text-xs wrap-anywhere text-muted">
            ID {account.workspace_id}
          </span>
          <Button
            size="sm"
            variant="ghost"
            className="size-8 min-h-8 shrink-0 p-0 text-muted"
            aria-label={t("payments.copy")}
            onClick={() => void copyId()}
          >
            <Copy aria-hidden="true" className="size-4" />
          </Button>
        </div>
        <WorkspaceMembers members={account.members} />
      </div>
      <div className="space-y-4 rounded-2xl bg-subtle p-4 sm:p-5">
        <div className="flex flex-wrap justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{t("payments.activeBalance")}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-2 break-all tabular-nums">
              <strong className="text-3xl font-semibold">
                {balance.toLocaleString(locale)}
              </strong>
              {period > 0 && (
                <span className="text-muted">
                  {t("payments.fromTotal", {
                    total: period.toLocaleString(locale),
                  })}
                </span>
              )}
            </p>
          </div>
          <div className="text-sm">
            <p className="text-muted">{t("payments.expires")}</p>
            <p className="mt-1 font-semibold tabular-nums">{expires}</p>
            <p className="mt-0.5 text-xs text-muted">{account.timezone}</p>
          </div>
        </div>
        {period > 0 && (
          <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
            {(
              [
                ["spent", period - balance],
                ["reserved", account.reserved],
                ["available", available],
              ] as const
            ).map(([label, value]) => (
              <span key={label} className="inline-flex items-center">
                {t(`payments.${label}`)}
                <strong className="ml-1 font-semibold text-ink tabular-nums">
                  {value.toLocaleString(locale)}
                </strong>
                {label === "reserved" && (
                  <button
                    className="ml-1 inline-flex size-5 cursor-pointer items-center justify-center rounded-full hover:text-brand focus-visible:outline-brand"
                    aria-label={t("operation.reserveHelp")}
                    aria-expanded={showReserve}
                    onClick={() => setShowReserve(!showReserve)}
                    type="button"
                  >
                    <CircleHelp className="size-4" aria-hidden="true" />
                  </button>
                )}
              </span>
            ))}
            {showReserve && (
              <p className="basis-full leading-5 text-ink">
                {t("operation.reserveHint")}
              </p>
            )}
          </div>
        )}
        {recent && (
          <div className="flex flex-wrap items-center justify-between gap-1 border-t border-line pt-3 text-sm text-warning-ink">
            <span>
              {t("payments.lastExpired", {
                total: recent.contacts.toLocaleString(locale),
                date: dateTime(recent.expired_at, locale, account.timezone),
              })}
            </span>
            {account.restorations.length > 1 && (
              <span>
                {t("payments.moreExpirations", {
                  count: account.restorations.length,
                })}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map(({ name, icon: Icon }) => (
          <Button
            key={name}
            onClick={() => onAction(name)}
            disabled={inactive[name]}
            variant={name === "grant" ? "primary" : "outline"}
            className="grow px-3 sm:grow-0"
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {t(`payments.actions.${name}`)}
          </Button>
        ))}
      </div>
      <div className="space-y-3 border-t border-line pt-5">
        <h3 className="font-semibold">{t("payments.lifetime")}</h3>
        <dl className="grid grid-cols-3 gap-3">
          {totals.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="mt-1 font-semibold break-all tabular-nums">
                {value.toLocaleString(locale)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function AccountDrawer({
  scope,
  workspaceId,
  invoice,
  onClose,
}: {
  scope: BillingAccess;
  workspaceId: string;
  invoice?: AdminBillingInvoice;
  onClose: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  const detail = useAccount(scope, workspaceId);
  const operation = useApplyOperation(scope, workspaceId);
  const [action, setAction] = useState<Action | null>(
    invoice ? "payment" : null,
  );
  const top = useRef<HTMLDivElement>(null);
  const unsupportedZone =
    detail.data && !supportsTimeZone(detail.data.timezone);
  const account = unsupportedZone
    ? { ...detail.data, timezone: "UTC" }
    : detail.data;
  useEffect(() => {
    if (top.current) top.current.parentElement?.scrollTo({ top: 0 });
  }, [action]);
  function select(next: Action | null) {
    operation.reset();
    setAction(next);
  }
  function submit(input: AdminBillingOperation) {
    operation.mutate(input, {
      onSuccess: () => {
        toast.success(t(`payments.done.${input.action}`));
        if (invoice) onClose();
        else select(null);
      },
    });
  }
  return (
    <SideDrawer
      wide
      title={
        action
          ? t(`payments.actions.${action}`)
          : (account?.name ?? t("payments.account"))
      }
      description={
        account
          ? action
            ? `${account.name} · ${account.owner_email} · ID ${account.workspace_id.slice(0, 8)}`
            : `${t("payments.role.owner")} · ${account.owner_email}`
          : undefined
      }
      headingStatus={
        account && !action ? (
          <AccountStatus status={account.status} />
        ) : undefined
      }
      closeLabel={t("ai.close")}
      onClose={onClose}
      busy={operation.isPending}
      className="sm:max-w-[640px] [&_header]:wrap-anywhere"
    >
      <div ref={top} className="shrink-0">
        {unsupportedZone && (
          <p className="mb-4 text-sm text-warning-ink" role="status">
            {t("payments.timezoneFallback")}
          </p>
        )}
        {!account ? (
          <LoadState
            failed={detail.isError}
            onRetry={() => void detail.refetch()}
          />
        ) : action ? (
          <OperationForm
            key={`${workspaceId}-${action}-${invoice?.id ?? ""}`}
            action={action}
            invoice={invoice}
            account={account}
            onCancel={() => (invoice ? onClose() : select(null))}
            onSubmit={submit}
            pending={operation.isPending}
            error={
              operation.error
                ? t(`payments.error.${billingError(operation.error)}`)
                : null
            }
          />
        ) : (
          <div className="space-y-5">
            <AccountSummary account={account} onAction={select} />
            <div className="border-t border-line pt-5">
              <MovementList scope={scope} workspaceId={workspaceId} />
            </div>
          </div>
        )}
      </div>
    </SideDrawer>
  );
}
