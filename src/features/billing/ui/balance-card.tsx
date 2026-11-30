import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

import type { BillingBalance } from "../api/billing-api";
import { currentDay, formatDate } from "../model/tariff";

export function BalanceCard({
  balance,
  timezone,
  now,
  loading,
  failed,
  canGrantTrial,
  grantingTrial,
  trialFailed,
  onRetry,
  onGrantTrial,
}: {
  balance: BillingBalance | undefined;
  timezone: string;
  now: number;
  loading: boolean;
  failed: boolean;
  canGrantTrial: boolean;
  grantingTrial: boolean;
  trialFailed: boolean;
  onRetry: () => void;
  onGrantTrial: () => void;
}) {
  const { t, i18n } = useTranslation("billing");
  const locale = i18n.resolvedLanguage ?? "ru";
  const expires = balance?.contacts_expires_at;
  const isExpired = !!expires && Date.parse(expires) <= now;
  const count = balance
    ? isExpired
      ? 0
      : balance.contacts_balance
    : undefined;
  const total = balance?.period_contacts_granted;
  const percent =
    count !== undefined && total !== undefined && total > 0
      ? Math.min(100, Math.max(0, Math.round((count / total) * 100)))
      : undefined;
  const trackTone =
    percent === undefined ? "" : percent > 20 ? "bg-success" : "bg-warning";

  return (
    <section
      aria-busy={loading}
      aria-label={t("balance.current")}
      className="space-y-4 rounded-2xl bg-surface p-4"
    >
      <span
        className={cn(
          "inline-flex min-h-6 items-center rounded-full px-3 text-xs font-medium",
          count ? "bg-success-soft text-success-ink" : "bg-info-soft text-ink",
        )}
      >
        {t("balance.packageName")}
      </span>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium">{t("balance.current")}</h2>
        <p className="text-right tabular-nums">
          <strong className="text-base">
            {count?.toLocaleString(locale) ?? "—"}
          </strong>
          {!!total && (
            <span className="ml-1 text-[13px] text-muted">
              {t("balance.outOf", { total: total.toLocaleString(locale) })}
            </span>
          )}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div
          aria-label={percent === undefined ? undefined : t("balance.current")}
          aria-valuemax={percent === undefined ? undefined : 100}
          aria-valuemin={percent === undefined ? undefined : 0}
          aria-valuenow={percent}
          className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-ink-5"
          role={percent === undefined ? undefined : "progressbar"}
        >
          {percent !== undefined && (
            <div
              className={cn("h-full rounded-full", trackTone)}
              style={{ width: `${percent}%` }}
            />
          )}
        </div>
        <span
          aria-hidden="true"
          className="w-8 text-right text-xs text-muted tabular-nums"
        >
          {percent === undefined ? "—" : `${percent}%`}
        </span>
      </div>
      <p className="text-xs leading-5 text-muted">
        {t(isExpired ? "balance.expiredAt" : "balance.activeUntil")}{" "}
        <span className="font-medium text-ink">
          {expires
            ? formatDate(currentDay(timezone, new Date(expires)), locale)
            : "—"}
        </span>
      </p>
      {failed && (
        <div
          className="flex flex-wrap items-center gap-2 text-xs text-danger"
          role="alert"
        >
          {t("balance.loadError")}
          <Button onClick={onRetry} size="sm" variant="ghost">
            {t("actions.retry")}
          </Button>
        </div>
      )}
      {balance?.trial_available && canGrantTrial && (
        <div className="space-y-2 border-t border-line pt-3">
          <p className="text-xs leading-5 text-muted">
            {t("trial.description", {
              contacts: `${balance.trial_contacts.toLocaleString(locale)} ${t("units.contacts", { count: balance.trial_contacts })}`,
              duration: t("units.days", { count: balance.trial_days }),
            })}
          </p>
          <Button
            variant="secondary"
            size="sm"
            disabled={grantingTrial}
            onClick={onGrantTrial}
          >
            {t(grantingTrial ? "trial.activating" : "trial.activate")}
          </Button>
          {trialFailed && (
            <p className="text-xs text-danger" role="alert">
              {t("trial.error")}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
