import type { AIModel } from "../api/ai-settings-api";

export function createPriceFormatter(language?: string) {
  return new Intl.NumberFormat(language, {
    style: "currency",
    currency: "USD",
    maximumSignificantDigits: 8,
  });
}

export function baseTokenRates(pricing: AIModel["pricing"]) {
  return [
    ["inputPrice", pricing?.input_usd_per_million],
    ["outputPrice", pricing?.output_usd_per_million],
  ] as const;
}
