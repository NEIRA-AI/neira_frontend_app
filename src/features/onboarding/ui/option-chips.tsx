import { cn } from "@/shared/lib/cn";

export function OptionChips<T extends string>({
  options,
  value,
  onChange,
  getLabel,
  ariaLabel,
  size = "md",
}: {
  options: readonly T[];
  value: T[];
  onChange: (value: T[]) => void;
  getLabel: (value: T) => string;
  ariaLabel: string;
  size?: "sm" | "md";
}) {
  const toggle = (option: T) =>
    onChange(
      value.includes(option)
        ? value.filter((item) => item !== option)
        : [...value, option],
    );

  return (
    <div
      aria-label={ariaLabel}
      className={cn("flex flex-wrap", size === "sm" ? "gap-1.5" : "gap-2")}
      role="group"
    >
      {options.map((option) => {
        const selected = value.includes(option);
        return (
          <button
            aria-pressed={selected}
            className={cn(
              "border transition-colors",
              size === "sm"
                ? "h-7 rounded-md px-2 text-xs"
                : "h-9 rounded-lg px-3 text-sm",
              selected
                ? "border-[#A670F8] bg-[#A670F8]/15 text-ob-text"
                : size === "sm"
                  ? "border-transparent bg-ob-field text-ob-placeholder hover:text-ob-text"
                  : "border-ob-field-hover text-ob-muted hover:border-ob-subtle hover:text-ob-text",
            )}
            key={option}
            onClick={() => toggle(option)}
            type="button"
          >
            {getLabel(option)}
          </button>
        );
      })}
    </div>
  );
}
