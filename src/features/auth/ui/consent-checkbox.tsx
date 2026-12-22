import { Check } from "lucide-react";
import type { ReactNode } from "react";

interface ConsentCheckboxProps {
  name: string;
  children: ReactNode;
  invalid?: boolean;
}

export function ConsentCheckbox({
  name,
  children,
  invalid = false,
}: ConsentCheckboxProps) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="relative flex size-6 shrink-0 items-center justify-center">
        <input
          aria-invalid={invalid}
          aria-labelledby={`${name}-description`}
          className="peer size-5 cursor-pointer appearance-none rounded-md border border-ink-40 checked:border-ink checked:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-invalid:border-danger"
          id={name}
          name={name}
          required
          type="checkbox"
        />
        <Check
          aria-hidden="true"
          className="pointer-events-none absolute size-3.5 stroke-3 text-surface opacity-0 peer-checked:opacity-100"
        />
      </span>
      <p
        className="pt-1 text-[13px] leading-4 text-ink-70"
        id={`${name}-description`}
      >
        {children}
      </p>
    </div>
  );
}
