import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useId } from "react";

import { cn } from "@/shared/lib/cn";

export type SelectOption = {
  value: string;
  label: string;
  textValue?: string;
  description?: string;
  disabled?: boolean;
};

type SelectProps = {
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[];
  ariaLabel: string;
  "aria-describedby"?: string;
  className?: string;
  contentClassName?: string;
  disabled?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
};

export function Select({
  value,
  onValueChange,
  options,
  ariaLabel,
  "aria-describedby": ariaDescribedBy,
  className,
  contentClassName,
  disabled,
  id,
  name,
  placeholder,
  required,
}: SelectProps) {
  const descriptionId = useId();

  return (
    <SelectPrimitive.Root
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      name={name}
      required={required}
    >
      <SelectPrimitive.Trigger
        aria-describedby={ariaDescribedBy}
        aria-label={ariaLabel}
        id={id}
        className={cn(
          "inline-flex min-h-10 min-w-32 cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3 text-sm text-ink transition-colors hover:bg-subtle",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon className="shrink-0 text-muted" asChild>
          <ChevronDown aria-hidden="true" className="size-4" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          className={cn(
            "z-50 min-w-(--radix-select-trigger-width) overflow-hidden rounded-xl border border-line bg-surface p-1 text-ink shadow-lg",
            contentClassName,
          )}
        >
          <SelectPrimitive.Viewport>
            {options.map((option, index) => {
              const describedBy = option.description
                ? `${descriptionId}-${index}`
                : undefined;
              return (
                <SelectPrimitive.Item
                  aria-describedby={describedBy}
                  key={option.value}
                  value={option.value}
                  textValue={option.textValue}
                  disabled={option.disabled}
                  className="relative flex min-h-9 cursor-pointer select-none items-center rounded-lg py-2 pr-8 pl-3 text-sm outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-brand-soft data-highlighted:text-brand"
                >
                  <span
                    className={cn(
                      "min-w-0 wrap-anywhere",
                      option.description &&
                        "[&>span:first-child]:block [&>span:first-child]:truncate",
                    )}
                    title={option.description ? option.label : undefined}
                  >
                    <SelectPrimitive.ItemText>
                      {option.label}
                    </SelectPrimitive.ItemText>
                    {describedBy && (
                      <span
                        className="mt-0.5 block text-xs leading-4 text-muted tabular-nums"
                        id={describedBy}
                      >
                        {option.description}
                      </span>
                    )}
                  </span>
                  <SelectPrimitive.ItemIndicator className="absolute right-2 text-brand">
                    <Check aria-hidden="true" className="size-4" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
