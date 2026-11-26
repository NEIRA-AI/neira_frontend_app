import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { formatDate, type BillingBalance } from "../model/preview";

export function BalanceCard({
  balance,
  today,
}: {
  balance: BillingBalance;
  today: string;
}) {
  const { t, i18n } = useTranslation("billingPreview");
  const expired = balance.expires < today;
  const paused = expired || balance.count <= 0;
  const percent = Math.max(
    0,
    Math.min(100, Math.round((balance.count / balance.total) * 100)),
  );
  const tone = paused
    ? "danger"
    : percent <= 20
      ? "warning"
      : percent <= 80
        ? "default"
        : "active";
  const styles = {
    default: { badge: "bg-info-soft text-ink", progress: "bg-info" },
    active: {
      badge: "bg-success-soft text-success-ink",
      progress: "bg-success",
    },
    warning: {
      badge: "bg-warning-soft text-warning-ink",
      progress: "bg-warning",
    },
    danger: { badge: "bg-danger-soft text-danger", progress: "bg-danger-fill" },
  }[tone];
  return (
    <section
      aria-label={t("balance.current")}
      className="space-y-4 rounded-2xl bg-surface p-4"
    >
      <span
        className={cn(
          "inline-flex min-h-6 items-center rounded-full px-3 text-xs font-medium",
          styles.badge,
        )}
      >
        {t(balance.trial ? "preview.trialName" : "preview.packageName")}
      </span>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium">{t("balance.current")}</h2>
        <p className="text-right">
          <strong className="text-base tabular-nums">
            {balance.count.toLocaleString(i18n.resolvedLanguage)}
          </strong>{" "}
          <span className="text-[13px] text-muted">
            {t("balance.outOfContacts", { count: balance.total })}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div
          aria-label={t("balance.current")}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={percent}
          className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-ink-5"
          role="progressbar"
        >
          <div
            className={cn("h-full rounded-full", styles.progress)}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="w-8 text-right text-xs text-muted tabular-nums">
          {percent}%
        </span>
      </div>
      <p className="text-xs leading-5 text-muted">
        {t(expired ? "balance.expiredAt" : "balance.activeUntil")}{" "}
        <span className="font-medium text-ink">
          {formatDate(balance.expires, i18n.resolvedLanguage ?? "ru")}
        </span>
      </p>
      {(paused || tone === "warning") && (
        <p
          className={cn(
            "flex items-center gap-2 text-xs",
            paused ? "text-danger" : "text-warning-ink",
          )}
          role="status"
        >
          <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
          {t(
            paused
              ? "balance.warnings.exhausted"
              : "balance.warnings.almostUsed",
          )}
        </p>
      )}
    </section>
  );
}
