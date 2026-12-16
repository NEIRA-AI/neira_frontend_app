import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import {
  ModelParameterNumber,
  ModelParameterRow,
} from "@/shared/ui/model-parameter-row";
import { Select } from "@/shared/ui/select";

import type { AIModel, AIModelUpdate } from "../api/ai-settings-api";
import {
  outputLimit,
  reasoningEfforts,
  samplingParameters,
} from "./ai-form-values";

export type VisibleParameter = NonNullable<
  AIModelUpdate["user_visible_parameters"]
>[number];

type ReasoningEffort = (typeof reasoningEfforts)[number];

const samplingSliders = {
  temperature: { step: 0.01, initial: 0.7 },
  top_p: { step: 0.001, initial: 1 },
  min_p: { step: 0.001, initial: 0 },
  top_a: { step: 0.001, initial: 0 },
  frequency_penalty: { step: 0.01, initial: 0 },
  presence_penalty: { step: 0.01, initial: 0 },
  repetition_penalty: { step: 0.01, initial: 1 },
} satisfies Partial<
  Record<VisibleParameter, { step: number; initial: number }>
>;

function ModelNumberSetting({
  name,
  label,
  help,
  min,
  max,
  step,
  sliderStep,
  sliderMax = max,
  saved,
  inherited,
  suggested,
  disabled,
  wideValue,
  visibility,
  onEdit,
}: {
  name: string;
  label: string;
  help: string;
  min: number;
  max: number;
  step: number | "any";
  sliderStep?: number;
  sliderMax?: number;
  saved?: number | null;
  inherited?: number | null;
  suggested?: number;
  disabled: boolean;
  wideValue?: boolean;
  visibility?: ReactNode;
  onEdit: () => void;
}) {
  const { i18n, t } = useTranslation("adminConsole");
  const format = new Intl.NumberFormat(i18n.resolvedLanguage, {
    maximumSignificantDigits: 17,
  });
  const automatic = inherited ?? suggested;
  const [overridden, setOverridden] = useState(saved != null);
  const [value, setValue] = useState(String(saved ?? automatic ?? ""));
  const sliderValue = overridden && value !== "" ? Number(value) : automatic;
  const slider =
    sliderStep !== undefined && sliderMax > min
      ? {
          min,
          max: sliderMax,
          step: sliderStep,
          value: Math.max(min, Math.min(sliderValue ?? min, sliderMax)),
          onValueChange: (next: number) => changeValue(String(next)),
        }
      : undefined;
  const helpContent = [help];
  if (inherited == null) {
    helpContent.push(t("ai.unreportedParameterValue"));
    if (suggested != null) {
      helpContent.push(
        t("ai.suggestedParameterValue", { value: format.format(suggested) }),
      );
    }
  }

  function changeValue(next: string) {
    setValue(next);
    onEdit();
  }

  return (
    <ModelParameterRow
      checked={overridden}
      disabled={disabled}
      help={helpContent.join(" ")}
      helpLabel={t("ai.parameterHelpLabel", { name: label })}
      label={label}
      onCheckedChange={(checked) => {
        setOverridden(checked);
        onEdit();
      }}
      toggleLabel={t("ai.parameterOverrideLabel", { name: label })}
      visibility={visibility}
      wideControls
    >
      {!overridden && (
        <input disabled={disabled} name={name} type="hidden" value="" />
      )}
      <ModelParameterNumber
        disabled={disabled || !overridden}
        inputMode={step === 1 && min >= 0 ? "numeric" : "decimal"}
        label={label}
        numberInput={
          overridden ? { name, min, max, step, required: true } : undefined
        }
        onValueChange={changeValue}
        placeholder="—"
        slider={slider}
        value={
          overridden ? value : automatic == null ? "" : format.format(automatic)
        }
        wideValue={wideValue}
      />
    </ModelParameterRow>
  );
}

function ModelReasoningSetting({
  efforts,
  providerDefault,
  saved,
  disabled,
  visibility,
  onEdit,
}: {
  efforts: readonly ReasoningEffort[];
  providerDefault?: ReasoningEffort | null;
  saved?: ReasoningEffort | null;
  disabled: boolean;
  visibility: ReactNode;
  onEdit: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  const [overridden, setOverridden] = useState(saved != null);
  const [value, setValue] = useState<ReasoningEffort | null>(saved ?? null);
  const help = t("ai.reasoningHelp");
  const chosen = value !== null && efforts.includes(value) ? value : null;
  const label = t("ai.modelParameterNames.reasoning_effort");
  const options = efforts.map((effort) => ({
    value: effort,
    label: t(`ai.reasoningLevels.${effort}`),
    disabled: false,
  }));
  if (!overridden && providerDefault && !efforts.includes(providerDefault)) {
    options.push({
      value: providerDefault,
      label: t(`ai.reasoningLevels.${providerDefault}`),
      disabled: true,
    });
  }

  return (
    <ModelParameterRow
      checked={overridden}
      disabled={disabled}
      help={
        providerDefault ? help : `${help} ${t("ai.unreportedParameterValue")}`
      }
      helpLabel={t("ai.parameterHelpLabel", { name: label })}
      label={label}
      onCheckedChange={(checked) => {
        if (checked && chosen === null) {
          setValue(
            providerDefault && efforts.includes(providerDefault)
              ? providerDefault
              : (efforts.at(-1) ?? null),
          );
        }
        setOverridden(checked);
        onEdit();
      }}
      toggleLabel={t("ai.parameterOverrideLabel", { name: label })}
      visibility={visibility}
      wideControls
    >
      <input
        disabled={disabled}
        name="reasoning_effort"
        type="hidden"
        value={overridden ? (value ?? "") : ""}
      />
      <Select
        ariaLabel={label}
        className="min-h-9 w-full min-w-0 bg-subtle"
        disabled={disabled || !overridden}
        onValueChange={(next) => {
          const effort = efforts.find((candidate) => candidate === next);
          if (effort === undefined || effort === chosen) return;
          setValue(effort);
          onEdit();
        }}
        options={options}
        placeholder={overridden ? t("ai.unavailableReasoningValue") : "—"}
        value={(overridden ? chosen : providerDefault) ?? ""}
      />
    </ModelParameterRow>
  );
}

export function ModelHistorySetting({
  model,
  defaultHistoryMessages,
  disabled,
  onEdit,
}: {
  model: AIModel;
  defaultHistoryMessages: number;
  disabled: boolean;
  onEdit: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  return (
    <ModelNumberSetting
      disabled={disabled}
      help={t("ai.historyMessagesHint")}
      inherited={defaultHistoryMessages}
      label={t("ai.historyMessages")}
      max={10000}
      min={0}
      name="history_messages"
      onEdit={onEdit}
      saved={model.history_messages}
      step={1}
    />
  );
}

export function ModelSettingsFields({
  model,
  disabled,
  visibleParameters,
  onVisibilityChange,
  onEdit,
}: {
  model: AIModel;
  disabled: boolean;
  visibleParameters: readonly VisibleParameter[];
  onVisibilityChange: (name: VisibleParameter, checked: boolean) => void;
  onEdit: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  const supported = model.supported_parameters;
  const outputParameter = supported.includes("max_completion_tokens")
    ? "max_completion_tokens"
    : supported.includes("max_tokens")
      ? "max_tokens"
      : null;
  const tokenFields = [
    {
      name: "context_window_tokens",
      label: t("ai.modelParameterNames.context_window_tokens"),
      help: t("ai.contextWindowHint"),
      min: 2,
      saved: model.context_window_tokens,
      inherited: model.context_length,
      sliderMax: model.context_length,
    },
    {
      name: "max_input_tokens",
      label: t("ai.modelParameterNames.max_input_tokens"),
      help: t("ai.inputTokensHint"),
      min: 1,
      saved: model.max_input_tokens,
      inherited: model.max_prompt_tokens,
      sliderMax: model.max_prompt_tokens ?? model.context_length,
    },
    ...(outputParameter
      ? [
          {
            name: outputLimit.name,
            label: t(`ai.modelParameterNames.${outputParameter}`),
            help: t("ai.maxTokensHint"),
            min: outputLimit.min,
            saved: model.model_parameters?.max_tokens,
            inherited: model.max_completion_tokens,
            sliderMax:
              model.max_completion_tokens ??
              (model.context_length == null ? null : model.context_length - 1),
          },
        ]
      : []),
  ];
  const tuningFields = samplingParameters.filter(({ name }) =>
    supported.includes(name),
  );
  const efforts = model.reasoning_efforts ?? [];

  function visibility(name: VisibleParameter, label: string) {
    return (
      <label className="flex w-fit max-w-full cursor-pointer items-center gap-2 text-xs leading-4 text-muted">
        <input
          aria-label={t("ai.parameterVisibilityLabel", { name: label })}
          checked={visibleParameters.includes(name)}
          className="size-3.5 shrink-0 accent-brand-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          disabled={disabled}
          onChange={(event) =>
            onVisibilityChange(name, event.currentTarget.checked)
          }
          type="checkbox"
        />
        <span className="min-w-0">{t("ai.parameterVisibility")}</span>
      </label>
    );
  }

  return (
    <fieldset className="space-y-2" disabled={disabled}>
      <legend className="text-sm font-semibold">
        {t("ai.modelParameters")}
      </legend>
      <div className="divide-y divide-line/60 border-y border-line">
        {tuningFields.map(({ name, ...spec }) => {
          const label = t(`ai.modelParameterNames.${name}`);
          const slider =
            name === "seed" || name === "top_k"
              ? undefined
              : samplingSliders[name];
          return (
            <ModelNumberSetting
              {...spec}
              disabled={disabled}
              help={t(`ai.parameterHelp.${name}`)}
              inherited={model.provider_parameter_defaults?.[name]}
              key={name}
              label={label}
              name={name}
              onEdit={onEdit}
              saved={model.model_parameters?.[name]}
              sliderStep={slider?.step}
              suggested={slider?.initial ?? 0}
              visibility={visibility(name, label)}
            />
          );
        })}
        {efforts.length > 0 && (
          <ModelReasoningSetting
            disabled={disabled}
            efforts={efforts}
            onEdit={onEdit}
            providerDefault={model.default_reasoning_effort}
            saved={model.model_parameters?.reasoning_effort}
            visibility={visibility(
              "reasoning_effort",
              t("ai.modelParameterNames.reasoning_effort"),
            )}
          />
        )}
        {tokenFields.map(({ sliderMax, ...field }) => (
          <ModelNumberSetting
            {...field}
            disabled={disabled}
            key={field.name}
            max={outputLimit.max}
            onEdit={onEdit}
            sliderMax={
              sliderMax == null
                ? undefined
                : Math.min(sliderMax, outputLimit.max)
            }
            sliderStep={sliderMax == null ? undefined : 1}
            step={1}
            wideValue
          />
        ))}
      </div>
    </fieldset>
  );
}
