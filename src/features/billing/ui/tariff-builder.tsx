import * as Tooltip from "@radix-ui/react-tooltip";
import { Info } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  formatDate,
  periods,
  maximumPackageContacts,
  rubles,
  type Package,
  type Period,
} from "../model/tariff";

export function TariffBuilder({
  contacts,
  period,
  calculation,
  canBuy,
  quoting,
  quoteFailed,
  onContacts,
  onPeriod,
  onPricing,
  onBuy,
}: {
  contacts: string;
  period: Period;
  calculation: Package | null;
  canBuy: boolean;
  quoting: boolean;
  quoteFailed: boolean;
  onContacts: (value: string) => void;
  onPeriod: (value: Period) => void;
  onPricing: () => void;
  onBuy: () => void;
}) {
  const { t, i18n } = useTranslation("billing");
  const id = useId();
  const locale = i18n.resolvedLanguage ?? "ru";
  const invalid = contacts !== "" && !calculation;
  const rows = [
    [
      t("builder.summary.contactsCost"),
      calculation ? rubles(calculation.contactsCost, locale) : "—",
    ],
    [
      t("builder.summary.extensionFee"),
      calculation ? rubles(calculation.extensionFee, locale) : "—",
    ],
    [
      t("builder.summary.activeUntil"),
      calculation ? formatDate(calculation.expires, locale) : "—",
    ],
  ];
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex min-w-0 flex-col gap-5 rounded-2xl bg-surface px-5 pt-6 pb-5 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold" id={`${id}-title`}>
          {t("builder.title")}
        </h2>
        <Button
          className="min-h-6 gap-1 rounded px-0 text-xs text-brand-strong"
          onClick={onPricing}
          size="sm"
          variant="ghost"
        >
          <Info aria-hidden="true" className="size-4" />
          <span className="underline underline-offset-2">
            {t("builder.pricingTable")}
          </span>
        </Button>
      </div>
      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <label className="text-sm font-medium" htmlFor={`${id}-contacts`}>
                {t("builder.contacts.label")}
              </label>
              <Tooltip.Provider delayDuration={150}>
                <Tooltip.Root>
                  <Tooltip.Trigger asChild>
                    <button
                      aria-label={t("builder.contacts.definitionAria")}
                      className="cursor-help rounded text-muted focus-visible:outline-2 focus-visible:outline-brand"
                      type="button"
                    >
                      <Info aria-hidden="true" className="size-4" />
                    </button>
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content
                      className="z-[60] max-w-[min(320px,calc(100vw-32px))] rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-5 text-ink shadow-lg"
                      collisionPadding={16}
                      sideOffset={8}
                    >
                      <strong>{t("builder.contacts.definitionTerm")}</strong>
                      {t("builder.contacts.definition")}
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>
              </Tooltip.Provider>
            </div>
            <p className="text-xs leading-4 text-muted">
              {t("builder.contacts.pricePerContact")}{" "}
              {rubles(calculation?.unitPrice ?? 10, locale)}
            </p>
          </div>
          <div className="min-w-0 sm:w-[200px] sm:shrink-0">
            <Input
              aria-describedby={invalid ? `${id}-contacts-error` : undefined}
              aria-invalid={invalid}
              className="min-h-10 rounded-[10px] border-transparent bg-subtle px-3 tabular-nums"
              disabled={quoting}
              id={`${id}-contacts`}
              inputMode="numeric"
              maxLength={12}
              onChange={(event) => onContacts(event.currentTarget.value)}
              value={contacts}
            />
            {invalid && (
              <p
                className="mt-1.5 text-xs text-danger"
                id={`${id}-contacts-error`}
                role="alert"
              >
                {Number(contacts) > maximumPackageContacts
                  ? t("builder.contacts.maximum", {
                      limit: maximumPackageContacts.toLocaleString(locale),
                    })
                  : t("builder.contacts.minimum", { count: 300 })}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium" id={`${id}-period`}>
              {t("builder.period.label")}
            </p>
            <p className="text-xs text-muted">
              {t("builder.period.base", { count: 30 })}
            </p>
          </div>
          <div
            aria-labelledby={`${id}-period`}
            className="flex h-9 rounded-[10px] bg-subtle p-0.5 sm:w-[200px] sm:shrink-0"
            role="group"
          >
            {periods.map((option) => (
              <button
                aria-label={t("units.days", { count: option })}
                aria-pressed={option === period}
                className={cn(
                  "min-w-0 flex-1 cursor-pointer rounded-lg px-1.5 text-[13px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand",
                  option === period
                    ? "flex-[1.4] bg-surface font-medium text-ink shadow-sm"
                    : "text-muted-strong hover:text-ink",
                )}
                disabled={quoting}
                key={option}
                onClick={() => onPeriod(option)}
                type="button"
              >
                {option === period
                  ? t("units.days", { count: option })
                  : option}
              </button>
            ))}
          </div>
        </div>
      </div>
      <dl className="space-y-2 border-y border-line py-5 text-xs font-medium">
        {rows.map(([label, value]) => (
          <div className="flex items-start justify-between gap-3" key={label}>
            <dt className="text-muted">{label}</dt>
            <dd className="text-right tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="flex items-baseline gap-3">
          <span className="text-lg font-semibold">{t("builder.total")}</span>
          <strong className="text-xl tabular-nums">
            {calculation ? rubles(calculation.amount, locale) : "—"}
          </strong>
        </p>
        <Button
          className="min-h-12 min-w-[180px] flex-1 px-5 text-base whitespace-nowrap"
          disabled={!calculation || !canBuy || quoting}
          onClick={onBuy}
        >
          {t(quoting ? "builder.quoting" : "builder.buyContacts")}
        </Button>
      </div>
      {quoteFailed && (
        <p className="text-xs text-danger" role="alert">
          {t("builder.quoteError")}
        </p>
      )}
    </section>
  );
}
