import { ChevronsUpDown } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { useBillingBalance } from "@/features/billing";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

const maxTimeout = 2_147_483_647;

function AccountBalance({
  workspaceId,
  onNavigate,
}: {
  workspaceId: string | null;
  onNavigate?: () => void;
}) {
  const { t, i18n } = useTranslation("dashboard");
  const { data, isPending, isFetching } = useBillingBalance(workspaceId);
  const [clock, setClock] = useState(Date.now);
  const deadline = Date.parse(data?.contacts_expires_at ?? "");

  useEffect(() => {
    if (!Number.isFinite(deadline) || deadline <= clock) return;

    // Browser timers cannot wait for a whole 30–90 day contact period at once.
    const timer = window.setTimeout(
      () => setClock(Date.now()),
      Math.min(Math.max(0, deadline - Date.now()), maxTimeout),
    );
    return () => window.clearTimeout(timer);
  }, [clock, deadline]);

  const expired = Number.isFinite(deadline) && deadline <= clock;
  const remaining = expired ? 0 : (data?.contacts_balance ?? 0);
  const total = expired ? 0 : (data?.period_contacts_granted ?? 0);
  const progress = total > 0 ? Math.min(100, (remaining / total) * 100) : 0;
  const number = new Intl.NumberFormat(i18n.resolvedLanguage);
  const balance = data
    ? t("contactsCount", {
        remaining: number.format(remaining),
        total: number.format(total),
      })
    : null;

  return (
    <div className="flex flex-col gap-4 px-3 pt-3 pb-4">
      <div className="flex flex-col gap-3">
        <div
          aria-hidden="true"
          className="h-0.5 overflow-hidden rounded-full bg-ink-5"
        >
          <div
            className={`h-full rounded-full ${Math.round(progress) > 20 ? "bg-success" : "bg-warning"}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-2 text-xs leading-none">
          <span className="shrink-0 font-medium text-ink-70">
            {t("contacts")}
          </span>
          {balance === null && isPending && isFetching ? (
            <span className="h-3 w-10 rounded bg-ink-10" role="status">
              <span className="sr-only">{t("loadingBalance")}</span>
            </span>
          ) : (
            <span
              aria-label={balance === null ? t("notAvailable") : undefined}
              aria-live="polite"
              className="min-w-0 truncate text-right text-ink-70 tabular-nums dark:text-ink-50"
              title={balance ?? undefined}
            >
              {balance ?? "—"}
            </span>
          )}
        </div>
      </div>
      <Button
        asChild
        className="h-8 min-h-0 w-full rounded-lg text-xs leading-none shadow-none motion-reduce:transition-none"
        size="sm"
      >
        <Link onClick={onNavigate} to={ROUTES.BILLING}>
          {t("topUp")}
        </Link>
      </Button>
    </div>
  );
}

export function AccountCard({
  collapsed,
  expanded,
  onNavigate,
  onToggle,
}: {
  collapsed: boolean;
  expanded: boolean;
  onNavigate?: () => void;
  onToggle: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const { user, workspaceId } = useAuth();
  const contentId = useId();
  const name = user?.name?.trim() || user?.email || t("accountLabel");
  const initial = Array.from(name)[0]?.toLocaleUpperCase() ?? "?";

  if (collapsed) {
    return (
      <div
        aria-label={t("accountLabel")}
        className="flex h-20 items-center justify-center"
      >
        <span className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-brand-20 text-[21px] font-semibold text-brand-light">
          {user?.avatar_url ? (
            <img
              alt=""
              className="size-full object-cover"
              src={user.avatar_url}
            />
          ) : (
            initial
          )}
        </span>
      </div>
    );
  }

  return (
    <section
      className="mx-3 overflow-hidden rounded-lg border border-brand-fill/30 bg-surface"
      aria-label={t("accountLabel")}
    >
      <button
        aria-controls={contentId}
        aria-expanded={expanded}
        aria-label={t(expanded ? "collapseAccount" : "expandAccount")}
        className="flex w-full cursor-pointer items-center gap-2 bg-brand-soft px-3 py-3 text-left transition-colors hover:bg-brand-fill/15 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand motion-reduce:transition-none dark:hover:bg-brand-20"
        onClick={onToggle}
        type="button"
      >
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-20 text-[18px] font-semibold text-brand"
        >
          {user?.avatar_url ? (
            <img
              alt=""
              className="size-full object-cover"
              src={user.avatar_url}
            />
          ) : (
            initial
          )}
        </span>
        <span className="min-w-0 truncate text-[13px] font-semibold text-ink">
          {name}
        </span>
        <ChevronsUpDown
          aria-hidden="true"
          className="ml-auto size-4 shrink-0 text-muted"
        />
      </button>
      <div
        aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        id={contentId}
        inert={!expanded}
      >
        <div className="min-h-0 overflow-hidden">
          <AccountBalance
            key={workspaceId}
            onNavigate={onNavigate}
            workspaceId={workspaceId}
          />
        </div>
      </div>
    </section>
  );
}
