import { useTranslation } from "react-i18next";

import type { AIModel } from "../api/ai-settings-api";
import { baseTokenRates, createPriceFormatter } from "../model/token-prices";

export function AITokenPrices({
  model,
  details = false,
}: {
  model: AIModel;
  details?: boolean;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const pricing = model.pricing;
  const usd = createPriceFormatter(i18n.resolvedLanguage);
  const baseRates = baseTokenRates(pricing);
  const cacheRates = [
    ["cacheReadPrice", pricing?.cache_read_usd_per_million],
    ["cacheWritePrice", pricing?.cache_write_usd_per_million],
  ] as const;
  const tokenRates = details
    ? [...baseRates, ...cacheRates.filter(([, value]) => value != null)]
    : baseRates;

  return (
    <div className={details ? "space-y-2 rounded-xl bg-subtle p-4" : undefined}>
      {details && (
        <h3 className="text-sm font-semibold">{t("ai.tokenPricing")}</h3>
      )}
      <dl
        className={`grid gap-x-4 gap-y-1 text-xs tabular-nums sm:grid-cols-2 ${details ? "" : "lg:grid-cols-1"}`}
      >
        {tokenRates.map(([label, value]) => (
          <div className="flex items-baseline gap-2" key={label}>
            <dt className="text-muted">{t(`ai.${label}`)}</dt>
            <dd aria-label={value == null ? t("ai.unknown") : undefined}>
              {value == null ? "—" : usd.format(Number(value))}
            </dd>
          </div>
        ))}
      </dl>
      {details &&
        pricing?.request_usd != null &&
        Number(pricing.request_usd) > 0 && (
          <p className="text-xs text-muted">
            {t("ai.requestPrice", {
              price: usd.format(Number(pricing.request_usd)),
            })}
          </p>
        )}
      {!model.available && pricing && (
        <p className="mt-1 text-xs text-muted">{t("ai.lastKnownPrice")}</p>
      )}
      {details && pricing?.conditional_rates && (
        <p className="text-xs text-muted">{t("ai.conditionalPrices")}</p>
      )}
    </div>
  );
}
