import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Select } from "@/shared/ui/select";

import type { AIModel } from "../api/ai-settings-api";
import { isJudgeModel } from "../model/model-eligibility";
import { baseTokenRates, createPriceFormatter } from "../model/token-prices";
import { SettingField } from "./ai-settings-fields";

export function JudgeModelField({
  initialModelId,
  models,
}: {
  initialModelId: string;
  models: AIModel[];
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const [modelId, setModelId] = useState(initialModelId);
  const selectedModel = models.find((model) => model.id === modelId);
  const modelUrl = selectedModel
    ? `https://openrouter.ai/${selectedModel.id.split("/").map(encodeURIComponent).join("/")}`
    : undefined;
  const usd = createPriceFormatter(i18n.resolvedLanguage);

  function describeRates(model?: AIModel) {
    const pricing = model?.pricing;
    const tokenRates = baseTokenRates(pricing);
    const hasTokenRates = tokenRates.some(([, rate]) => rate != null);
    const request = pricing?.request_usd;
    if (!hasTokenRates && request == null) {
      return t("ai.modelRatesUnavailable");
    }

    const rates = [];
    if (model && !model.available) rates.push(t("ai.lastKnownPrice"));
    if (hasTokenRates) {
      const amounts = tokenRates.map(
        ([label, rate]) =>
          `${t(`ai.${label}`)} ${rate == null ? "—" : usd.format(Number(rate))}`,
      );
      rates.push(t("ai.modelTokenRate", { rates: amounts.join(" · ") }));
    }
    if (request != null) {
      rates.push(
        t("ai.modelRequestRate", { price: usd.format(Number(request)) }),
      );
    }
    return rates.join(" · ");
  }

  const options = models.filter(isJudgeModel).map((model) => {
    const name = model.effective_label ?? model.label;
    return {
      value: model.id,
      label: `${model.provider} / ${name}`,
      textValue: name,
      description: describeRates(model),
    };
  });
  if (!options.some((option) => option.value === modelId)) {
    const name =
      selectedModel?.effective_label ?? selectedModel?.label ?? modelId;
    options.unshift({
      value: modelId,
      label: t("ai.currentModelUnavailable", {
        model: selectedModel ? `${selectedModel.provider} / ${name}` : name,
      }),
      textValue: name,
      description: describeRates(selectedModel),
    });
  }
  const modelLabel = t("ai.judgeModel");

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-end lg:gap-4">
      <SettingField label={modelLabel}>
        {({ id }) => (
          <Select
            ariaLabel={modelLabel}
            className="w-full min-w-0 [&>span:first-child]:truncate"
            contentClassName="max-h-[min(20rem,var(--radix-select-content-available-height))] w-(--radix-select-trigger-width) overflow-y-auto"
            id={id}
            name="judge_model_id"
            onValueChange={setModelId}
            options={options}
            required
            value={modelId}
          />
        )}
      </SettingField>
      <div className="min-w-0 space-y-0.5 rounded-xl bg-subtle px-3 py-2 text-xs leading-5 text-muted tabular-nums">
        {selectedModel && (
          <p className="wrap-anywhere">
            {t("ai.provider")}{" "}
            <span className="font-medium text-ink">
              {selectedModel.provider}
            </span>
            {selectedModel.context_length != null && (
              <>
                {" · "}
                {t("ai.providerContext")}{" "}
                {t("ai.tokens", { count: selectedModel.context_length })}
              </>
            )}
          </p>
        )}
        <p>{describeRates(selectedModel)}</p>
        {selectedModel?.pricing?.conditional_rates && (
          <p>{t("ai.conditionalPrices")}</p>
        )}
        {modelUrl && (
          <a
            className="inline-flex min-h-7 items-center gap-1.5 rounded-sm font-medium text-brand-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            href={modelUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t("ai.openRouterModelPage")}
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
