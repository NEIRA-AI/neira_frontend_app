import * as Popover from "@radix-ui/react-popover";
import * as Tooltip from "@radix-ui/react-tooltip";
import { CircleHelp, SlidersHorizontal, X } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import {
  changeConfigurationModel,
  sameModelConfiguration,
  type ModelConfiguration,
  type ModelOption,
  type ModelParameter,
} from "./model-configuration";
import "./model-configuration-popover.css";
import { testSessionError } from "./test-session-error";

function ParameterControl({
  spec,
  value,
  onChange,
  readOnly,
}: {
  spec: ModelParameter;
  value: number | null | undefined;
  onChange: (value: number | null) => void;
  readOnly: boolean;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  const [numberDraft, setNumberDraft] = useState<string | null>(null);
  const enabled = value != null;
  const inactive = readOnly || !spec.supported;
  const label = t(`modelConfiguration.parameters.${spec.name}`);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(48px,88px)_64px] items-center gap-x-3 gap-y-1 py-2.5">
      <div className="flex min-w-0 items-center gap-2">
        <button
          aria-label={t("modelConfiguration.enableParameter", { name: label })}
          aria-checked={enabled}
          className={cn(
            "inline-flex h-5 w-8 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40",
            enabled ? "bg-brand-fill" : "bg-line",
          )}
          disabled={inactive}
          onClick={() => {
            setNumberDraft(null);
            onChange(enabled ? null : spec.default);
          }}
          role="switch"
          type="button"
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-4 rounded-full bg-surface transition-transform",
              enabled && "translate-x-3",
            )}
          />
        </button>
        <label
          className={cn(
            "text-xs font-medium leading-4 text-ink",
            !spec.supported && "text-muted",
          )}
          htmlFor={`${id}-number`}
        >
          {label}
        </label>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button
              aria-label={t("modelConfiguration.aboutParameter", {
                name: label,
              })}
              className="shrink-0 cursor-help rounded text-muted focus-visible:outline-2 focus-visible:outline-brand"
              type="button"
            >
              <CircleHelp aria-hidden="true" className="size-3.5" />
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              className="z-[70] max-w-64 rounded-lg bg-ink px-3 py-2 text-xs leading-5 text-surface shadow-lg"
              sideOffset={6}
            >
              {t(
                spec.supported
                  ? `modelConfiguration.descriptions.${spec.name}`
                  : "modelConfiguration.unsupportedParameter",
              )}
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </div>
      <input
        aria-label={label}
        className="agent-model-range h-5 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-35"
        disabled={inactive || !enabled}
        max={spec.maximum}
        min={spec.minimum}
        onChange={(event) => {
          setNumberDraft(null);
          onChange(Number(event.target.value));
        }}
        step={spec.step}
        type="range"
        value={value ?? spec.default}
      />
      <Input
        className="agent-model-number min-h-9 rounded-lg bg-subtle px-2 text-center text-xs tabular-nums"
        disabled={inactive || !enabled}
        id={`${id}-number`}
        max={spec.maximum}
        min={spec.minimum}
        onChange={(event) => {
          setNumberDraft(event.target.value);
          const number = event.target.valueAsNumber;
          if (
            Number.isFinite(number) &&
            number >= spec.minimum &&
            number <= spec.maximum &&
            (spec.step !== 1 || Number.isInteger(number))
          )
            onChange(number);
        }}
        required={enabled}
        step={spec.step}
        type="number"
        value={numberDraft ?? value ?? spec.default}
      />
      {!spec.supported && (
        <span className="col-span-3 pl-10 text-[11px] text-muted">
          {t("modelConfiguration.unsupportedShort")}
        </span>
      )}
    </div>
  );
}

function ConfigurationForm({
  value,
  models,
  onApply,
  onClose,
  readOnly,
  scope,
}: {
  value: ModelConfiguration;
  models: ModelOption[];
  onApply: (value: ModelConfiguration) => Promise<void> | void;
  onClose: () => void;
  readOnly: boolean;
  scope: "agent" | "test";
}) {
  const { t } = useTranslation("agents");
  const [draft, setDraft] = useState(value);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const model = models.find((item) => item.id === draft.modelId);
  const changed = !sameModelConfiguration(draft, value);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !changed || readOnly) return;
    setPending(true);
    setError(null);
    try {
      await onApply(draft);
      onClose();
    } catch (reason) {
      setError(
        scope === "test"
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
      onSubmit={(event) => void submit(event)}
    >
      <div className="flex shrink-0 items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">
          {t("modelConfiguration.title")}
        </h3>
        <Popover.Close
          aria-label={t("modelConfiguration.close")}
          className="grid size-7 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand"
          disabled={pending}
        >
          <X aria-hidden="true" className="size-4" />
        </Popover.Close>
      </div>
      <Select
        ariaLabel={t("chat.modelLabel")}
        className="mt-3 w-full min-w-0 shrink-0 bg-subtle [&>span:first-child]:truncate"
        disabled={readOnly || pending}
        onValueChange={(id) => {
          const next = models.find((item) => item.id === id);
          if (next) setDraft(changeConfigurationModel(draft, next));
        }}
        options={models.map((item) => ({ value: item.id, label: item.label }))}
        value={draft.modelId}
      />
      <div className="mt-4 min-h-0 overflow-y-auto overscroll-contain border-t border-line pt-4">
        <h4 className="text-sm font-semibold">
          {t("modelConfiguration.parametersTitle")}
        </h4>
        <p className="mt-1 text-xs leading-5 text-muted">
          {t("modelConfiguration.parametersHint")}
        </p>
        <Tooltip.Provider delayDuration={200}>
          <div className="mt-2 divide-y divide-line/60">
            {model?.parameters.map((spec) => (
              <ParameterControl
                key={`${draft.modelId}:${spec.name}`}
                onChange={(next) =>
                  setDraft((current) => ({
                    ...current,
                    parameters: { ...current.parameters, [spec.name]: next },
                  }))
                }
                readOnly={readOnly || pending}
                spec={spec}
                value={draft.parameters[spec.name]}
              />
            ))}
          </div>
        </Tooltip.Provider>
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
          {error && (
            <p className="mt-2 text-xs text-danger" role="alert">
              {error}
            </p>
          )}
          <Button
            className="mt-3 w-full"
            disabled={pending || !changed}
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
  onApply,
  disabled,
  readOnly = false,
  scope,
  className,
}: {
  value: ModelConfiguration;
  models: ModelOption[];
  onApply: (value: ModelConfiguration) => Promise<void> | void;
  disabled?: boolean;
  readOnly?: boolean;
  scope: "agent" | "test";
  className?: string;
}) {
  const { t } = useTranslation("agents");
  const [open, setOpen] = useState(false);
  const model = models.find((item) => item.id === value.modelId);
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
          disabled={disabled || models.length === 0}
          variant="outline"
        >
          <span className="min-w-0 truncate">
            {model?.label ?? (value.modelId || t("chat.modelLabel"))}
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
            models={models}
            onApply={onApply}
            onClose={() => setOpen(false)}
            readOnly={readOnly}
            scope={scope}
            value={value}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
