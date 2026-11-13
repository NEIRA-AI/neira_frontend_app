import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import {
  followUpDelayUnits,
  getFollowUpDelaySeconds,
  type FollowUpStepDraft,
} from "../../model/follow-up-draft";

const textFieldClassName =
  "w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-6 text-ink outline-none placeholder:text-ink-70 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15";

function StepOptions<Value extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ReadonlyArray<{ id: Value; label: string }>;
  value: Value;
  onChange: (value: Value) => void;
}) {
  const name = useId();
  return (
    <fieldset className="inline-flex max-w-full min-w-0 items-stretch gap-0.5 rounded-xl border border-line bg-subtle p-0.5">
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label className="relative min-w-0 cursor-pointer" key={option.id}>
          <input
            checked={option.id === value}
            className="peer sr-only"
            name={name}
            onChange={() => onChange(option.id)}
            type="radio"
            value={option.id}
          />
          <span className="grid h-full min-h-9 place-items-center rounded-lg px-2 py-1 text-center text-sm font-medium text-ink-70 hover:text-ink peer-checked:bg-surface peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-brand sm:px-2.5">
            {option.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export function FollowUpStep({
  step,
  position,
  last,
  onChange,
  onRemove,
}: {
  step: FollowUpStepDraft;
  position: number;
  last: boolean;
  onChange: (fields: Partial<Omit<FollowUpStepDraft, "id">>) => void;
  onRemove?: () => void;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const [expanded, setExpanded] = useState(true);
  const [showFallback, setShowFallback] = useState(false);
  const focusFallback = useRef(false);
  const isPrompt = step.mode === "prompt";
  const modeLabel = t(isPrompt ? "followUpGenerate" : "followUpFixedText");
  const content = isPrompt ? step.prompt : step.text;
  const delay = getFollowUpDelaySeconds(step);
  const unit = followUpDelayUnits.find(({ id }) => id === step.unit);
  const delayLabel =
    delay === null
      ? "—"
      : delay === 0
        ? t("followUpImmediately")
        : `+${step.delay} ${unit ? t(unit.label) : ""}`;

  return (
    <li className="relative flex min-w-0 items-start gap-2.5 @min-[500px]/stage:gap-3">
      {!last && (
        <span
          aria-hidden="true"
          className="absolute -bottom-3 left-[13px] top-9 w-px bg-line"
        />
      )}
      <span
        aria-hidden="true"
        className="relative mt-2.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-semibold text-brand-strong tabular-nums"
      >
        {position}
      </span>
      <div
        className={cn(
          "min-w-0 flex-1 rounded-xl border bg-surface",
          expanded ? "border-brand-20" : "border-line",
        )}
      >
        <button
          aria-controls={`${id}-fields`}
          aria-expanded={expanded}
          className="grid min-h-12 w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 rounded-xl px-3 py-2.5 text-left hover:bg-subtle/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand @min-[570px]/stage:grid-cols-[auto_auto_minmax(0,1fr)_auto] @min-[570px]/stage:gap-x-3"
          onClick={() => setExpanded(!expanded)}
          type="button"
        >
          <span className="sr-only">{t("followUpStep", { position })}</span>
          <Badge className="max-w-24 truncate rounded-md tabular-nums">
            {delayLabel}
          </Badge>
          <Badge
            className="min-w-0 justify-self-start whitespace-normal"
            tone={isPrompt ? "brandSoft" : "neutral"}
          >
            {modeLabel}
          </Badge>
          <span
            className={cn(
              "col-span-3 row-start-2 min-w-0 truncate text-xs text-ink-70 @min-[570px]/stage:col-span-1 @min-[570px]/stage:row-start-auto @min-[570px]/stage:text-sm",
              !content.trim() && "italic",
            )}
          >
            {content.trim() || t("followUpEmptyStep")}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "col-start-3 row-start-1 size-4 shrink-0 text-muted @min-[570px]/stage:col-start-4",
              expanded && "rotate-180",
            )}
          />
        </button>

        <div
          className="border-t border-line p-3 sm:p-4"
          hidden={!expanded}
          id={`${id}-fields`}
        >
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-sm text-ink-70" htmlFor={`${id}-delay`}>
                  {t("followUpDelay")}
                </label>
                <Input
                  aria-describedby={`${id}-delay-anchor${delay === null ? ` ${id}-delay-error` : ""}`}
                  aria-invalid={delay === null || undefined}
                  className="min-h-10 w-18 px-2.5 tabular-nums"
                  id={`${id}-delay`}
                  inputMode="numeric"
                  min={0}
                  onChange={(event) => onChange({ delay: event.target.value })}
                  step={1}
                  type="number"
                  value={step.delay}
                />
                <StepOptions
                  label={t("followUpUnit")}
                  onChange={(unit) => onChange({ unit })}
                  options={followUpDelayUnits.map(({ id, label }) => ({
                    id,
                    label: t(label),
                  }))}
                  value={step.unit}
                />
                <span className="text-sm text-ink-70" id={`${id}-delay-anchor`}>
                  {t(
                    position === 1
                      ? "followUpAfterAgent"
                      : "followUpAfterPrevious",
                  )}
                </span>
              </div>
              {delay === null && (
                <p className="text-xs text-danger" id={`${id}-delay-error`}>
                  {t("followUpInvalidDelay")}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StepOptions
                  label={t("followUpMessageType")}
                  onChange={(mode) => onChange({ mode })}
                  options={[
                    { id: "prompt", label: t("followUpGenerate") },
                    { id: "text", label: t("followUpFixedText") },
                  ]}
                  value={step.mode}
                />
                <span className="text-xs text-ink-70" id={`${id}-mode-help`}>
                  {t(isPrompt ? "followUpPromptHelp" : "followUpTextHelp")}
                </span>
              </div>
              <textarea
                aria-describedby={`${id}-mode-help`}
                aria-label={t(
                  isPrompt ? "followUpInstructions" : "followUpMessageText",
                )}
                className={textFieldClassName}
                onChange={(event) =>
                  onChange(
                    isPrompt
                      ? { prompt: event.target.value }
                      : { text: event.target.value },
                  )
                }
                placeholder={t(
                  isPrompt
                    ? "followUpPromptPlaceholder"
                    : "followUpTextPlaceholder",
                )}
                rows={3}
                value={content}
              />
            </div>

            {isPrompt &&
              (showFallback || step.fallback ? (
                <div className="space-y-2">
                  <label
                    className="block text-sm font-medium"
                    htmlFor={`${id}-fallback`}
                  >
                    {t("followUpFallbackText")}
                  </label>
                  <textarea
                    className={textFieldClassName}
                    id={`${id}-fallback`}
                    onChange={(event) =>
                      onChange({ fallback: event.target.value })
                    }
                    placeholder={t("followUpFallbackPlaceholder")}
                    ref={(field) => {
                      if (field && focusFallback.current) {
                        field.focus();
                        focusFallback.current = false;
                      }
                    }}
                    rows={2}
                    value={step.fallback}
                  />
                </div>
              ) : (
                <Button
                  className="h-auto min-h-9 px-0 text-left text-brand-strong hover:bg-transparent hover:underline"
                  onClick={() => {
                    focusFallback.current = true;
                    setShowFallback(true);
                  }}
                  size="sm"
                  variant="ghost"
                >
                  <Plus aria-hidden="true" className="size-4 shrink-0" />
                  {t("followUpAddFallback")}
                </Button>
              ))}

            {onRemove && (
              <div className="flex justify-end border-t border-line pt-2">
                <Button
                  aria-label={t("followUpRemoveStep", { position })}
                  className="text-muted-strong hover:bg-danger-soft hover:text-danger"
                  onClick={onRemove}
                  size="sm"
                  variant="ghost"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                  {t("followUpRemoveMessage")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
