import * as Tooltip from "@radix-ui/react-tooltip";
import { CircleHelp } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

import { Input } from "./input";
import { Switch } from "./switch";
import "./model-parameter-row.css";

function ParameterHelp({
  label,
  help,
  compact,
}: {
  label: string;
  help: string;
  compact: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip.Provider delayDuration={200}>
      <Tooltip.Root onOpenChange={setOpen} open={open}>
        <Tooltip.Trigger asChild>
          <button
            aria-label={label}
            className={cn(
              "grid shrink-0 cursor-help place-items-center rounded text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand",
              compact ? "size-3.5" : "size-5",
            )}
            onClick={(event) => {
              event.preventDefault();
              setOpen(true);
            }}
            type="button"
          >
            <CircleHelp
              aria-hidden="true"
              className={compact ? "size-3.5" : "size-4"}
            />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            className="z-[70] max-w-64 rounded-lg bg-ink px-3 py-2 text-xs leading-5 text-surface shadow-lg"
            collisionPadding={12}
            sideOffset={6}
          >
            {help}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export function ModelParameterRow({
  label,
  help,
  helpLabel,
  toggleLabel,
  checked = false,
  onCheckedChange,
  disabled,
  children,
  error,
  visibility,
  compact = false,
  wideControls = false,
}: {
  label: string;
  help: string;
  helpLabel: string;
  toggleLabel?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  children: ReactNode;
  error?: string;
  visibility?: ReactNode;
  compact?: boolean;
  wideControls?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid items-center gap-x-3 gap-y-1 py-2.5",
        wideControls
          ? "grid-cols-[minmax(0,1fr)_min(45%,15rem)]"
          : "grid-cols-[minmax(0,1fr)_min(44%,10.25rem)]",
      )}
    >
      <div className="min-w-0 space-y-2">
        <div className="flex min-w-0 items-center gap-2">
          {onCheckedChange && (
            <Switch
              checked={checked}
              disabled={disabled}
              label={toggleLabel ?? label}
              onCheckedChange={onCheckedChange}
              size="sm"
            />
          )}
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cn(
                "font-medium wrap-break-word",
                compact ? "text-xs leading-4" : "text-sm leading-5",
              )}
            >
              {label}
            </span>
            <ParameterHelp compact={compact} help={help} label={helpLabel} />
          </div>
        </div>
        {visibility}
      </div>
      <div className="min-w-0">{children}</div>
      {error && <p className="col-span-2 text-xs text-danger">{error}</p>}
    </div>
  );
}

type ParameterSlider = {
  min: number;
  max: number;
  step: number;
  value: number;
  onValueChange: (value: number) => void;
};

export function ModelParameterNumber({
  label,
  value,
  slider,
  disabled,
  invalid,
  onValueChange,
  placeholder,
  compact = false,
  wideValue = false,
  inputMode = "decimal",
  numberInput,
}: {
  label: string;
  value: string | number;
  slider?: ParameterSlider;
  disabled?: boolean;
  invalid?: boolean;
  onValueChange: (text: string) => void;
  placeholder?: string;
  compact?: boolean;
  wideValue?: boolean;
  inputMode?: "decimal" | "numeric";
  numberInput?: {
    name: string;
    min: number;
    max: number;
    step: number | "any";
    required?: boolean;
  };
}) {
  return (
    <div className="ml-auto flex items-center justify-end gap-3">
      {slider && (
        <input
          aria-label={label}
          className="model-parameter-range h-5 min-w-0 flex-1 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-35"
          disabled={disabled}
          max={slider.max}
          min={slider.min}
          onChange={(event) => slider.onValueChange(event.target.valueAsNumber)}
          step={slider.step}
          type="range"
          value={slider.value}
        />
      )}
      <Input
        aria-invalid={invalid || undefined}
        aria-label={label}
        className={cn(
          "min-h-9 rounded-lg bg-subtle px-2 text-center tabular-nums",
          slider
            ? wideValue
              ? "w-24 max-w-[65%] shrink-0"
              : "w-16 shrink-0"
            : "max-w-32",
          compact && "text-xs",
        )}
        disabled={disabled}
        inputMode={inputMode}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder={placeholder}
        type={numberInput ? "number" : "text"}
        value={value}
        {...numberInput}
      />
    </div>
  );
}
