import type { InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

import { AuthFieldError } from "./auth-message";

interface AuthFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "placeholder"
> {
  id: string;
  label: string;
  error?: string;
  /** Marks the field when the reason is explained elsewhere. */
  invalid?: boolean;
  hint?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function AuthField({
  id,
  label,
  error,
  invalid,
  hint,
  leading,
  trailing,
  className,
  ...input
}: AuthFieldProps) {
  const description = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      <div className="relative">
        {leading && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center"
          >
            {leading}
          </span>
        )}
        <input
          aria-describedby={description}
          aria-invalid={Boolean(error) || invalid}
          className={cn(
            "peer h-11 w-full rounded-[10px] border border-transparent bg-subtle px-5 pt-4 text-sm text-ink outline-none focus:border-brand aria-invalid:border-danger",
            leading && "pl-10",
            trailing && "pr-12",
            className,
          )}
          id={id}
          name={id}
          // The label rests inside the field while this placeholder is shown.
          placeholder=" "
          {...input}
        />
        <label
          className={cn(
            "pointer-events-none absolute top-1.5 left-5 text-[11px] leading-[13px] text-ink-70 transition-all motion-reduce:transition-none",
            "peer-placeholder-shown:top-[13px] peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[17px]",
            "peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:leading-[13px]",
            "peer-autofill:top-1.5 peer-autofill:text-[11px] peer-autofill:leading-[13px]",
            leading && "left-10",
          )}
          htmlFor={id}
        >
          {label}
        </label>
        {trailing}
      </div>
      {error ? (
        <AuthFieldError id={`${id}-error`}>{error}</AuthFieldError>
      ) : (
        hint && (
          <p
            className="pl-1 text-xs leading-[15px] text-ink-70"
            id={`${id}-hint`}
          >
            {hint}
          </p>
        )
      )}
    </div>
  );
}
