import { cn } from "@/shared/lib/cn";

export function Switch({
  "aria-describedby": describedBy,
  checked,
  className,
  disabled,
  label,
  onCheckedChange,
  size = "default",
}: {
  "aria-describedby"?: string;
  checked: boolean;
  className?: string;
  disabled?: boolean;
  label: string;
  onCheckedChange: (checked: boolean) => void;
  size?: "default" | "sm";
}) {
  return (
    <button
      aria-checked={checked}
      aria-describedby={describedBy}
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed",
        size === "sm"
          ? "h-5 w-8 disabled:opacity-40"
          : "h-6 w-10 disabled:opacity-50",
        checked ? "bg-brand-fill" : size === "sm" ? "bg-line" : "bg-muted/35",
        className,
      )}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      role="switch"
      type="button"
    >
      <span
        aria-hidden="true"
        className={cn(
          "rounded-full transition-transform motion-reduce:transition-none",
          size === "sm" ? "size-4 bg-surface" : "size-5 bg-on-brand",
          checked && (size === "sm" ? "translate-x-3" : "translate-x-4"),
        )}
      />
    </button>
  );
}
