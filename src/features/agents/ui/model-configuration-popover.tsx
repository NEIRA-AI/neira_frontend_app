import * as Popover from "@radix-ui/react-popover";
import { SlidersHorizontal, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import {
  ModelParameterNumber,
  ModelParameterRow,
} from "@/shared/ui/model-parameter-row";
import { Select } from "@/shared/ui/select";

import {
  changeConfigurationModel,
  editableModelParameters,
  modelDisplayTitle,
  sameModelConfiguration,
  type EditableParameter,
  type ModelConfiguration,
  type ModelOption,
  type ModelParameterControl,
  type ReasoningEffort,
} from "./model-configuration";
import { testSessionError, testSessionErrorCode } from "./test-session-error";

type ModelSettings = {
  value: ModelConfiguration;
  models: ModelOption[];
  savedModelId: string;
  revision?: number;
  configurationId?: string;
  onApply: (
    value: ModelConfiguration,
    expectedRevision: number | undefined,
  ) => Promise<void> | void;
  readOnly: boolean;
  scope: "agent" | "test";
};

function parameterNumber(text: string, spec: ModelParameterControl) {
  const decimal = text.trim().replace(",", ".");
  const number = Number(decimal);
  return /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(decimal) &&
    Number.isFinite(number) &&
    (!Number.isInteger(spec.step) || Number.isInteger(number)) &&
    number >= spec.minimum &&
    number <= spec.maximum
    ? number
    : null;
}

function ParameterControl({
  spec,
  value,
  input,
  numberFormat,
  onInput,
  onChange,
  disabled,
}: {
  spec: ModelParameterControl;
  value: number | null | undefined;
  input: string | undefined;
  numberFormat: Intl.NumberFormat;
  onInput: (text: string) => void;
  onChange: (value: number | null) => void;
  disabled: boolean;
}) {
  const { t } = useTranslation("agents");
  const overridden = value != null;
  const invalid =
    overridden &&
    !disabled &&
    input !== undefined &&
    parameterNumber(input, spec) === null;
  const label = t(`modelConfiguration.parameters.${spec.name}`);
  const help = t(`modelConfiguration.descriptions.${spec.name}`);

  return (
    <ModelParameterRow
      checked={overridden}
      compact
      disabled={disabled}
      error={
        invalid
          ? t(
              Number.isInteger(spec.step)
                ? "modelConfiguration.integerParameterInvalid"
                : "modelConfiguration.parameterInvalid",
              { minimum: spec.minimum, maximum: spec.maximum },
            )
          : undefined
      }
      help={
        !overridden && !spec.default_applied
          ? `${help} ${t("modelConfiguration.suggestedParameterValue")}`
          : help
      }
      helpLabel={t("modelConfiguration.aboutParameter", { name: label })}
      label={label}
      onCheckedChange={(checked) => onChange(checked ? spec.default : null)}
      toggleLabel={t("modelConfiguration.overrideParameter", { name: label })}
    >
      <ModelParameterNumber
        compact
        disabled={disabled || !overridden}
        inputMode={
          Number.isInteger(spec.step) && spec.minimum >= 0
            ? "numeric"
            : "decimal"
        }
        invalid={invalid}
        label={label}
        onValueChange={onInput}
        slider={
          spec.name === "top_k" || spec.name === "seed"
            ? undefined
            : {
                min: spec.minimum,
                max: spec.maximum,
                step: spec.step,
                value: value ?? spec.default,
                onValueChange: onChange,
              }
        }
        value={input ?? numberFormat.format(value ?? spec.default)}
      />
    </ModelParameterRow>
  );
}

function ReasoningControl({
  options,
  inherited,
  value,
  onChange,
  disabled,
}: {
  options: ReasoningEffort[];
  inherited: ReasoningEffort | null | undefined;
  value: ReasoningEffort | null | undefined;
  onChange: (value: ReasoningEffort | null) => void;
  disabled: boolean;
}) {
  const { t } = useTranslation("agents");
  const label = t("modelConfiguration.parameters.reasoning_effort");
  const overridden = value != null;
  const inheritedValue =
    inherited && options.includes(inherited) ? inherited : null;
  const preferred =
    inheritedValue && inheritedValue !== "none"
      ? inheritedValue
      : options.includes("medium")
        ? "medium"
        : (options.findLast((effort) => effort !== "none") ?? options[0]);
  return (
    <ModelParameterRow
      checked={overridden}
      compact
      disabled={disabled}
      help={t("modelConfiguration.descriptions.reasoning_effort")}
      helpLabel={t("modelConfiguration.aboutParameter", { name: label })}
      label={label}
      onCheckedChange={(checked) =>
        onChange(checked ? (preferred ?? null) : null)
      }
      toggleLabel={t("modelConfiguration.overrideParameter", { name: label })}
    >
      <Select
        ariaLabel={label}
        className="ml-auto flex min-h-9 w-full max-w-[164px] min-w-0 rounded-lg bg-subtle px-2 text-xs"
        disabled={disabled || !overridden}
        onValueChange={(next) => {
          const effort = options.find((option) => option === next);
          if (effort) onChange(effort);
        }}
        options={options.map((effort) => ({
          value: effort,
          label: t(`modelConfiguration.reasoningEfforts.${effort}`),
        }))}
        placeholder={t("modelConfiguration.usesDefault")}
        value={value ?? inheritedValue ?? ""}
      />
    </ModelParameterRow>
  );
}

function ConfigurationForm({
  value,
  models,
  savedModelId,
  revision,
  configurationId,
  onApply,
  onClose,
  readOnly,
  scope,
}: ModelSettings & { onClose: () => void }) {
  const { t, i18n } = useTranslation("agents");
  const [edit, setEdit] = useState<{
    base: Pick<ModelSettings, "value" | "revision" | "configurationId">;
    draft: ModelConfiguration;
  } | null>(null);
  const [inputs, setInputs] = useState<
    Partial<Record<EditableParameter, string>>
  >({});
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverConflict, setServerConflict] = useState(false);
  const base = edit?.base ?? { value, revision, configurationId };
  const draft = edit?.draft ?? value;
  const model = models.find((item) => item.id === draft.modelId);
  const label = modelDisplayTitle(
    model?.label ?? draft.label,
    model?.provider ?? draft.provider,
    draft.modelId,
  );
  const isSavedModel = draft.modelId === savedModelId;
  const canEditModel = Boolean(model || (isSavedModel && draft.label));
  const parameters = editableModelParameters(model);
  const reasoningOptions = model?.reasoning_efforts ?? [];
  const hasEditableParameters =
    parameters.length > 0 || reasoningOptions.length > 0;
  const numberFormat = new Intl.NumberFormat(i18n.resolvedLanguage, {
    maximumFractionDigits: 20,
    useGrouping: false,
  });
  const invalid = parameters.some((spec) => {
    const input = inputs[spec.name];
    return input !== undefined && parameterNumber(input, spec) === null;
  });
  const changed = !sameModelConfiguration(draft, base.value);
  const conflict =
    serverConflict ||
    revision !== base.revision ||
    configurationId !== base.configurationId ||
    !sameModelConfiguration(value, base.value);
  const changedModel =
    configurationId === base.configurationId &&
    value.modelId !== base.value.modelId;
  const updatedModel = models.find((item) => item.id === value.modelId);

  function changeDraft(
    update: (current: ModelConfiguration) => ModelConfiguration,
  ) {
    setEdit((previous) => ({
      base: previous?.base ?? { value, revision, configurationId },
      draft: update(previous?.draft ?? value),
    }));
  }

  function changeParameter(spec: ModelParameterControl, next: number | null) {
    setInputs((previous) => ({ ...previous, [spec.name]: undefined }));
    changeDraft((current) => ({
      ...current,
      parameters: { ...current.parameters, [spec.name]: next },
    }));
  }

  function renderParameter(spec: ModelParameterControl) {
    return (
      <ParameterControl
        input={inputs[spec.name]}
        key={`${draft.modelId}:${spec.name}`}
        disabled={pending || readOnly}
        numberFormat={numberFormat}
        onChange={(next) => changeParameter(spec, next)}
        onInput={(text) => {
          setInputs((previous) => ({ ...previous, [spec.name]: text }));
          const next = parameterNumber(text, spec);
          changeDraft((current) =>
            next === null
              ? current
              : {
                  ...current,
                  parameters: { ...current.parameters, [spec.name]: next },
                },
          );
        }}
        spec={spec}
        value={draft.parameters[spec.name]}
      />
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !changed || readOnly || invalid || conflict || !canEditModel)
      return;
    setPending(true);
    setError(null);
    try {
      await onApply(draft, base.revision);
      onClose();
    } catch (reason) {
      const code = testSessionErrorCode(reason);
      if (
        code === "revision_conflict" ||
        code === "test_configuration_conflict"
      )
        setServerConflict(true);
      else if (
        code === "unsupported_model" ||
        code === "unsupported_test_model"
      )
        setError(t("chat.errorModelUnavailable"));
      else
        setError(
          code === "unsupported_model_parameters"
            ? t("modelConfiguration.optionsChanged")
            : scope === "test"
              ? testSessionError(reason, t)
              : t("modelConfiguration.saveError"),
        );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="flex max-h-[calc(var(--radix-popover-content-available-height)-32px)] flex-col"
      noValidate
      onSubmit={(event) => void submit(event)}
    >
      <div className="flex shrink-0 items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">
          {t("modelConfiguration.title")}
        </h3>
        <Popover.Close
          aria-label={t("modelConfiguration.close")}
          className="grid size-7 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          disabled={pending}
        >
          <X aria-hidden="true" className="size-4" />
        </Popover.Close>
      </div>
      <div className="mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <Select
          ariaLabel={t("chat.modelLabel")}
          className="w-full min-w-0 bg-subtle [&>span:first-child]:truncate"
          contentClassName="max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-y-auto"
          disabled={readOnly || pending || models.length === 0}
          onValueChange={(id) => {
            const next = models.find((item) => item.id === id);
            if (!next || next.id === draft.modelId) return;
            setInputs({});
            setError(null);
            changeDraft((current) =>
              next.id === base.value.modelId
                ? base.value
                : changeConfigurationModel(current, model, next),
            );
          }}
          options={[
            ...(!model && draft.modelId
              ? [{ value: draft.modelId, label, disabled: true }]
              : []),
            ...models.map((item) => ({
              value: item.id,
              label: modelDisplayTitle(item.label, item.provider, item.id),
              textValue: item.label || item.id,
            })),
          ]}
          value={draft.modelId}
        />
        {!model && draft.modelId && (
          <p className="mt-2 text-xs leading-5 text-muted" role="status">
            {t(
              isSavedModel
                ? "modelConfiguration.notOffered"
                : "modelConfiguration.selectionUnavailable",
            )}
          </p>
        )}
        {model && (
          <div className="mt-4 border-t border-line pt-4">
            <h4 className="text-sm font-semibold">
              {t("modelConfiguration.parametersTitle")}
            </h4>
            {hasEditableParameters ? (
              <>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {t("modelConfiguration.parametersHint")}
                </p>
                <div className="mt-2 divide-y divide-line/60">
                  {parameters.map(renderParameter)}
                  {reasoningOptions.length > 0 && (
                    <ReasoningControl
                      disabled={pending || readOnly}
                      inherited={model.default_reasoning_effort}
                      onChange={(next) =>
                        changeDraft((current) => ({
                          ...current,
                          parameters: {
                            ...current.parameters,
                            reasoning_effort: next,
                          },
                        }))
                      }
                      options={reasoningOptions}
                      value={draft.parameters.reasoning_effort}
                    />
                  )}
                </div>
              </>
            ) : (
              <p className="mt-1 text-xs leading-5 text-muted">
                {t("modelConfiguration.noEditableParameters")}
              </p>
            )}
          </div>
        )}
      </div>
      {!readOnly && (
        <div className="mt-4 shrink-0 border-t border-line pt-3">
          <p className="text-xs leading-5 text-muted">
            {t(
              scope === "agent"
                ? "modelConfiguration.agentHint"
                : "modelConfiguration.testHint",
            )}
          </p>
          {(conflict || error || invalid) && (
            <p className="mt-2 text-xs leading-5 text-danger" role="alert">
              {conflict
                ? changedModel
                  ? t("modelConfiguration.modelChanged", {
                      model: modelDisplayTitle(
                        updatedModel?.label ?? value.label,
                        updatedModel?.provider ?? value.provider,
                        value.modelId,
                      ),
                    })
                  : t("modelConfiguration.conflict")
                : invalid
                  ? t("modelConfiguration.checkParameters")
                  : error}
            </p>
          )}
          <Button
            className="mt-3 w-full"
            disabled={
              pending || !changed || !canEditModel || invalid || conflict
            }
            size="sm"
            type="submit"
          >
            {t(
              pending
                ? "modelConfiguration.saving"
                : scope === "agent"
                  ? "modelConfiguration.save"
                  : "modelConfiguration.apply",
            )}
          </Button>
        </div>
      )}
    </form>
  );
}

export function ModelConfigurationPopover({
  value,
  models,
  savedModelId,
  revision,
  configurationId,
  onApply,
  disabled,
  readOnly = false,
  scope,
  className,
}: Omit<ModelSettings, "readOnly"> & {
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
}) {
  const { t } = useTranslation("agents");
  const [open, setOpen] = useState(false);
  const model = models.find((item) => item.id === value.modelId);
  const label = modelDisplayTitle(
    model?.label ?? value.label,
    model?.provider ?? value.provider,
    value.modelId || t("chat.modelLabel"),
  );
  return (
    <Popover.Root onOpenChange={setOpen} open={open}>
      <Popover.Trigger asChild>
        <Button
          aria-label={t(
            scope === "agent"
              ? "modelConfiguration.openAgent"
              : "modelConfiguration.openTest",
          )}
          className={cn(
            "min-w-0 justify-between gap-3 text-left font-normal data-[state=open]:border-brand",
            className,
          )}
          disabled={disabled || (!value.modelId && models.length === 0)}
          variant="outline"
        >
          <span className="min-w-0 truncate" title={label}>
            {label}
          </span>
          <SlidersHorizontal
            aria-hidden="true"
            className="size-4 shrink-0 text-muted"
          />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={t("modelConfiguration.title")}
          align={scope === "agent" ? "start" : "end"}
          collisionPadding={12}
          sideOffset={8}
          className="z-50 max-h-[var(--radix-popover-content-available-height)] w-[420px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-line bg-surface p-4 text-ink shadow-xl outline-none"
        >
          <ConfigurationForm
            configurationId={configurationId}
            models={models}
            savedModelId={savedModelId}
            onApply={onApply}
            onClose={() => setOpen(false)}
            readOnly={readOnly}
            revision={revision}
            scope={scope}
            value={value}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
