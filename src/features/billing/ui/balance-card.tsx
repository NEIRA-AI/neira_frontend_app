import { useTranslation } from "react-i18next";

export function BalanceCard() {
  const { t } = useTranslation("billing");

  return (
    <section
      aria-label={t("balance.current")}
      className="space-y-4 rounded-2xl bg-surface p-4"
    >
      <span className="inline-flex min-h-6 items-center rounded-full bg-info-soft px-3 text-xs font-medium text-ink">
        {t("balance.packageName")}
      </span>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium">{t("balance.current")}</h2>
        <p className="text-right">
          <strong className="text-base tabular-nums">—</strong>
        </p>
      </div>
      <div aria-hidden="true" className="flex items-center gap-2">
        <div className="h-2 min-w-0 flex-1 rounded-full bg-ink-5" />
        <span className="w-8 text-right text-xs text-muted tabular-nums">
          —
        </span>
      </div>
      <p className="text-xs leading-5 text-muted">
        {t("balance.activeUntil")}{" "}
        <span className="font-medium text-ink">—</span>
      </p>
    </section>
  );
}
