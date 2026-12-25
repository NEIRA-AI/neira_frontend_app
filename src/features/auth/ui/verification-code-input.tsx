import * as OneTimePasswordField from "@radix-ui/react-one-time-password-field";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import "./verification-code-input.css";

const verificationCodeLength = 6;
// Radix stores a flat string and needs a character for each empty slot.
const emptySlot = "_";

function focusSlot(root: HTMLDivElement | null, index: number) {
  const slots = root?.querySelectorAll<HTMLInputElement>('input[type="text"]');
  slots?.item(index)?.focus();
}

interface VerificationCodeInputProps {
  id: string;
  label: string;
  value: string[];
  invalid: boolean;
  appearance?: "outline" | "filled";
  autoFocus?: boolean;
  readOnly?: boolean;
  onChange: (code: string[]) => void;
}

export function VerificationCodeInput({
  id,
  label,
  value,
  invalid,
  appearance = "outline",
  autoFocus,
  readOnly,
  onChange,
}: VerificationCodeInputProps) {
  const { t } = useTranslation("auth");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) focusSlot(root.current, 0);
  }, [autoFocus]);

  function clearSlot(index: number) {
    if (!value[index]) return;
    const updated = [...value];
    updated[index] = "";
    onChange(updated);
  }

  return (
    <OneTimePasswordField.Root
      aria-describedby={invalid ? `${id}-error` : undefined}
      aria-label={label}
      autoSubmit={false}
      className={cn(
        "flex gap-2",
        appearance === "filled" ? "justify-between" : "justify-center sm:gap-3",
      )}
      onPaste={(event) => {
        event.preventDefault();
        const digits = event.clipboardData
          .getData("text/plain")
          .replace(/\D/g, "");
        if (readOnly || !digits || digits.length > verificationCodeLength)
          return;

        onChange(digits.split(""));
        focusSlot(root.current, digits.length - 1);
      }}
      onValueChange={(code) =>
        onChange(
          Array.from(code, (digit) => (digit === emptySlot ? "" : digit)),
        )
      }
      readOnly={readOnly}
      ref={root}
      sanitizeValue={(code) => code.replace(/[^\d_]/g, "")}
      validationType="none"
      value={value.map((digit) => digit || emptySlot).join("")}
    >
      {Array.from({ length: verificationCodeLength }, (_, index) => {
        const digit = value[index] ?? "";
        return (
          <div
            className={cn(
              "group/otp-slot relative min-w-0 flex-1 text-xl text-ink",
              appearance === "filled"
                ? "h-14 max-w-[46px] font-bold sm:max-w-13"
                : "aspect-square max-w-12 font-medium",
            )}
            key={index}
          >
            <OneTimePasswordField.Input
              aria-invalid={invalid || undefined}
              aria-label={t("verify.codeCharacter", {
                position: index + 1,
                length: verificationCodeLength,
              })}
              asChild
              className={cn(
                "block size-full cursor-text rounded-lg border border-line bg-surface text-center caret-transparent outline-none transition-colors selection:bg-transparent focus:border-brand focus:outline-1 focus:outline-solid focus:outline-brand motion-reduce:transition-none",
                appearance === "filled" &&
                  "rounded-[10px] border-transparent bg-subtle",
                invalid && "border-danger",
              )}
              id={index === 0 ? id : undefined}
              index={index}
              inputMode="numeric"
              onChange={(event) => {
                if (!event.currentTarget.value) {
                  event.preventDefault();
                  clearSlot(index);
                }
              }}
              onKeyDown={(event) => {
                if (readOnly && event.key !== "Tab") {
                  event.preventDefault();
                  return;
                }
                if (event.key === "Backspace" || event.key === "Delete") {
                  event.preventDefault();
                  const target =
                    event.key === "Backspace" && !digit
                      ? value.findLastIndex(
                          (previousDigit, position) =>
                            position < index && previousDigit !== "",
                        )
                      : index;
                  if (target === -1) return;

                  clearSlot(target);
                  if (target !== index) focusSlot(root.current, target);
                }
              }}
              onPointerDown={(event) => {
                const input = event.currentTarget;
                if (input === input.ownerDocument.activeElement) {
                  // Select now so a later frame cannot steal focus after the next keypress.
                  event.preventDefault();
                  input.select();
                }
              }}
              pattern="[0-9]"
            >
              <input value={digit} />
            </OneTimePasswordField.Input>
            {!readOnly && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none invisible absolute top-1/2 h-5 -translate-y-1/2 border-s-2 border-current group-focus-within/otp-slot:visible motion-safe:group-focus-within/otp-slot:animate-[verification-caret-blink_1.2s_step-end_infinite]",
                  digit ? "left-[calc(50%+0.5ch)]" : "left-1/2",
                )}
              />
            )}
          </div>
        );
      })}
      <input name="code" type="hidden" value={value.join("")} />
    </OneTimePasswordField.Root>
  );
}
