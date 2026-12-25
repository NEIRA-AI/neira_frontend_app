import { ChevronDown, ListFilter } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import type {
  AdminBillingMovement,
  MovementFilters,
} from "../../api/admin-billing-api";
import {
  useMovements,
  type BillingAccess,
} from "../../model/use-admin-billing";
import { dateTime, money } from "./formatting";
import { headClass, Results, rowClass, SearchBar } from "./list-controls";

const kinds = [
  "manual_grant",
  "manual_debit",
  "change_expiry",
  "restoration",
  "purchase",
  "trial",
  "expiration",
  "charge",
] as const;
const columns =
  "sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(4rem,0.8fr)_minmax(4rem,0.8fr)_minmax(0,1fr)_1rem]";

function MovementRow({
  item,
  compact,
}: {
  item: AdminBillingMovement;
  compact: boolean;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  const positive = item.contacts_delta > 0;
  const operation = t(`payments.kind.${item.kind}`);
  const delta = item.contacts_delta.toLocaleString(locale, {
    signDisplay: "exceptZero",
  });
  const details = [
    [t("payments.id"), item.id],
    [t("payments.accountId"), item.workspace_id],
    [t("payments.actor"), item.actor_email ?? t("payments.automatic")],
    [t("payments.reason"), item.reason],
    [t("payments.invoiceNumber"), item.invoice_number],
    [
      t("payments.paidAt"),
      item.paid_at ? dateTime(item.paid_at, locale) : null,
    ],
    [
      t("operation.period"),
      item.duration_days
        ? t("operation.duration", { days: item.duration_days })
        : null,
    ],
    [
      t("payments.amount"),
      item.amount_kopecks === null ? null : money(item.amount_kopecks, locale),
    ],
    [
      t("payments.balanceBefore"),
      (item.balance_after - item.contacts_delta).toLocaleString(locale),
    ],
    [t("payments.balanceAfter"), item.balance_after.toLocaleString(locale)],
    [
      t("payments.beforeDate"),
      item.expires_at_before ? dateTime(item.expires_at_before, locale) : null,
    ],
    [t("payments.afterDate"), dateTime(item.expires_at_after, locale)],
  ];
  return (
    <details className="group">
      <summary
        className={cn(
          rowClass,
          "grid-cols-[minmax(0,1fr)_auto_1rem] list-none [&::-webkit-details-marker]:hidden",
          !compact && columns,
        )}
      >
        <span className="grid gap-1">
          <span className="font-medium wrap-anywhere">{operation}</span>
          <span className="text-xs text-muted tabular-nums">
            {dateTime(item.effective_at, locale)}
          </span>
          {!compact && (
            <span className="truncate text-xs text-muted sm:hidden">
              {item.workspace_name}
            </span>
          )}
        </span>
        {!compact && (
          <span
            className="hidden truncate sm:block"
            title={item.workspace_name}
          >
            {item.workspace_name}
          </span>
        )}
        <span className="grid gap-1 text-right tabular-nums">
          <span
            className={cn(
              "font-semibold",
              positive
                ? "text-success-ink"
                : item.contacts_delta < 0
                  ? "text-danger"
                  : "text-muted",
            )}
          >
            {delta}
          </span>
          <span className={cn("text-xs text-muted", !compact && "sm:hidden")}>
            {t("payments.after")} · {item.balance_after.toLocaleString(locale)}
          </span>
        </span>
        {!compact && (
          <>
            <span className="hidden text-right tabular-nums sm:block">
              {item.balance_after.toLocaleString(locale)}
            </span>
            <span
              className="hidden truncate text-xs text-muted sm:block"
              title={item.actor_email ?? undefined}
            >
              {item.actor_email ?? t("payments.automatic")}
            </span>
          </>
        )}
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-muted transition-transform group-open:rotate-180"
        />
      </summary>
      <dl className="grid gap-2 rounded-b-xl bg-subtle/60 p-4 text-sm">
        {details.map(
          ([label, value]) =>
            value && (
              <div
                key={label}
                className="flex flex-wrap justify-between gap-x-4 gap-y-1"
              >
                <dt className="shrink-0 text-muted">{label}</dt>
                <dd className="min-w-0 font-medium wrap-anywhere tabular-nums">
                  {value}
                </dd>
              </div>
            ),
        )}
      </dl>
    </details>
  );
}

function boundary(value: string, through = false) {
  if (!value) return undefined;
  const day = new Date(`${value}T00:00:00`);
  if (through) day.setDate(day.getDate() + 1);
  return day.toISOString();
}

function HistoryFilters({
  initial,
  onApply,
}: {
  initial: MovementFilters;
  onApply: (next: MovementFilters) => void;
}) {
  const { t } = useTranslation("adminConsole");
  const [kind, setKind] = useState(initial.kind ?? "all");
  const [invalid, setInvalid] = useState(false);
  const dateInput = (iso: string | undefined | null, through = false) => {
    if (!iso) return "";
    const d = new Date(iso);
    if (through) d.setDate(d.getDate() - 1);
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const from = String(data.get("from") ?? "");
    const to = String(data.get("to") ?? "");
    if (from && to && to < from) {
      setInvalid(true);
      return;
    }
    onApply({
      kind: kinds.find((k) => k === kind),
      actor: String(data.get("actor") ?? "").trim() || undefined,
      date_from: boundary(from),
      date_to: boundary(to, true),
    });
  }
  return (
    <form
      onSubmit={submit}
      className="space-y-3 rounded-xl bg-subtle/60 p-4 text-sm"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          {t("payments.movement")}
          <Select
            ariaLabel={t("payments.movement")}
            value={kind}
            onValueChange={setKind}
            options={[
              { value: "all", label: t("payments.allKinds") },
              ...kinds.map((k) => ({
                value: k,
                label: t(`payments.kind.${k}`),
              })),
            ]}
          />
        </label>
        <label className="grid gap-1.5">
          {t("payments.actorFilter")}
          <Input
            type="search"
            autoComplete="off"
            className="min-h-10"
            name="actor"
            maxLength={320}
            defaultValue={initial.actor}
          />
        </label>
        <label className="grid min-w-0 gap-1.5">
          {t("payments.from")}
          <Input
            className="min-h-10 min-w-0"
            type="date"
            name="from"
            min="0001-01-01"
            max="9999-12-30"
            defaultValue={dateInput(initial.date_from)}
          />
        </label>
        <label className="grid min-w-0 gap-1.5">
          {t("payments.to")}
          <Input
            className="min-h-10 min-w-0"
            type="date"
            name="to"
            min="0001-01-01"
            max="9999-12-30"
            defaultValue={dateInput(initial.date_to, true)}
          />
        </label>
      </div>
      {invalid && (
        <p role="alert" className="text-danger">
          {t("payments.invalidRange")}
        </p>
      )}
      <div className="flex gap-2">
        <Button size="sm" type="submit">
          {t("payments.apply")}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onApply({})}>
          {t("payments.reset")}
        </Button>
      </div>
    </form>
  );
}

export function MovementList({
  scope,
  workspaceId,
}: {
  scope: BillingAccess;
  workspaceId?: string;
}) {
  const { t } = useTranslation("adminConsole");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<MovementFilters>({});
  const [offset, setOffset] = useState(0);
  const [open, setOpen] = useState(false);
  const count = Object.values(filters).filter(Boolean).length;
  const query = useMovements(scope, {
    ...filters,
    q: search,
    workspace_id: workspaceId,
    offset,
  });
  const filterButton = (
    <Button
      variant={count || open ? "secondary" : "outline"}
      onClick={() => setOpen(!open)}
      aria-expanded={open}
    >
      <ListFilter aria-hidden="true" className="size-4" />
      {t("payments.filters")}
      {count > 0 && ` · ${count}`}
    </Button>
  );
  return (
    <div className="space-y-4">
      {workspaceId ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{t("payments.history")}</h3>
          {filterButton}
        </div>
      ) : (
        <SearchBar
          placeholder={t("payments.search")}
          onSearch={(value) => {
            if (value !== search) {
              setSearch(value);
              setOffset(0);
            }
          }}
          onRefresh={() => void query.refetch()}
          fetching={query.isFetching}
        >
          {filterButton}
        </SearchBar>
      )}
      {open && (
        <HistoryFilters
          initial={filters}
          onApply={(next) => {
            setFilters(next);
            setOffset(0);
            setOpen(false);
          }}
        />
      )}
      <p className="text-xs text-muted">
        {t("payments.historyTime")} ·{" "}
        {Intl.DateTimeFormat().resolvedOptions().timeZone}
      </p>
      <Results
        query={query}
        empty={t(search || count ? "payments.empty" : "payments.noMovements")}
        offset={offset}
        onOffset={setOffset}
      >
        {(rows) => (
          <>
            {!workspaceId && (
              <div className={cn(headClass, columns)}>
                <span>{t("payments.movement")}</span>
                <span>{t("payments.account")}</span>
                <span className="text-right">{t("payments.change")}</span>
                <span className="text-right">{t("payments.after")}</span>
                <span>{t("payments.actor")}</span>
              </div>
            )}
            {rows.map((item) => (
              <MovementRow
                key={item.id}
                item={item}
                compact={Boolean(workspaceId)}
              />
            ))}
          </>
        )}
      </Results>
    </div>
  );
}
