import { useRef, useState, type ClipboardEvent, type MouseEvent } from "react";

import { cn } from "@/shared/lib/cn";

import "./verification-code-input.css";

export const verificationCodeLength = 6;

interface VerificationCodeInputProps {
  id: string;
  label: string;
  value: string;
  invalid: boolean;
  autoFocus?: boolean;
  readOnly?: boolean;
  onChange: (code: string) => void;
  onComplete?: (code: string) => void;
}

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function VerificationCodeInput({
  id,
  label,
  value,
  invalid,
  autoFocus,
  readOnly,
  onChange,
  onComplete,
}: VerificationCodeInputProps) {
  const slotsRef = useRef<HTMLSpanElement>(null);
  const [focused, setFocused] = useState(false);
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const activeSlot = Math.min(selection.start, verificationCodeLength - 1);
  const atEnd = selection.start === verificationCodeLength;

  function readSelection(input: HTMLInputElement) {
    setSelection({
      start: input.selectionStart ?? input.value.length,
      end: input.selectionEnd ?? input.value.length,
    });
  }

  function updateCode(input: HTMLInputElement, code: string, caret: number) {
    if (input.value !== code) {
      input.value = code;
      input.setSelectionRange(caret, caret);
    }

    readSelection(input);
    if (code === value) return;

    onChange(code);
    if (code.length === verificationCodeLength) onComplete?.(code);
  }

  function pasteCode(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    if (readOnly) return;
    const pastedCode = digitsOnly(event.clipboardData.getData("text"));
    if (!pastedCode || pastedCode.length > verificationCodeLength) return;

    const input = event.currentTarget;
    if (pastedCode.length === verificationCodeLength) {
      updateCode(input, pastedCode, verificationCodeLength);
      return;
    }

    const start = input.selectionStart ?? value.length;
    const end = input.selectionEnd ?? start;
    const available = verificationCodeLength - value.length + end - start;
    const inserted = pastedCode.slice(0, available);
    updateCode(
      input,
      value.slice(0, start) + inserted + value.slice(end),
      start + inserted.length,
    );
  }

  function placeCaret(event: MouseEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const slots = slotsRef.current;
    if (
      !slots ||
      event.detail !== 1 ||
      input.selectionStart !== input.selectionEnd
    ) {
      return;
    }

    const passedSlots = Array.from(slots.children).filter((slot) => {
      const { left, width } = slot.getBoundingClientRect();
      return event.clientX >= left + width / 2;
    });
    const position = Math.min(passedSlots.length, value.length);
    input.setSelectionRange(position, position);
    readSelection(input);
  }

  return (
    <label className="relative block cursor-text" htmlFor={id}>
      <span className="sr-only">{label}</span>
      <input
        aria-describedby={invalid ? `${id}-error` : undefined}
        aria-invalid={invalid || undefined}
        autoComplete="one-time-code"
        autoFocus={autoFocus}
        className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
        id={id}
        inputMode="numeric"
        maxLength={verificationCodeLength}
        name="code"
        onBlur={() => setFocused(false)}
        onChange={(event) => {
          const input = event.currentTarget;
          const caret = input.selectionStart ?? input.value.length;
          const code = digitsOnly(input.value).slice(0, verificationCodeLength);
          updateCode(
            input,
            code,
            digitsOnly(input.value.slice(0, caret)).length,
          );
        }}
        onClick={placeCaret}
        onFocus={(event) => {
          setFocused(true);
          readSelection(event.currentTarget);
        }}
        onPaste={pasteCode}
        onSelect={(event) => readSelection(event.currentTarget)}
        pattern={`[0-9]{${verificationCodeLength}}`}
        readOnly={readOnly}
        required
        type="text"
        value={value}
      />
      <span
        aria-hidden="true"
        className="flex justify-center gap-2 sm:gap-3"
        ref={slotsRef}
      >
        {Array.from({ length: verificationCodeLength }, (_, index) => {
          const digit = value[index];
          const active = focused && index === activeSlot;
          const selected =
            focused && index >= selection.start && index < selection.end;

          return (
            <span
              className={cn(
                "flex aspect-square min-w-0 max-w-12 flex-1 items-center justify-center rounded-lg border border-line bg-surface text-xl font-medium text-ink transition-colors motion-reduce:transition-none",
                invalid && "border-danger",
                selected && "bg-brand-soft",
                active && "border-brand outline-1 outline-brand",
              )}
              key={index}
            >
              <span className="relative flex h-6 items-center">
                {digit}
                {active && selection.start === selection.end && (
                  <span
                    className={cn(
                      "absolute h-5 border-s-2 border-current motion-safe:animate-[verification-caret-blink_1.2s_step-end_infinite]",
                      digit ? (atEnd ? "left-full" : "right-full") : "left-1/2",
                    )}
                    key={selection.start}
                  />
                )}
              </span>
            </span>
          );
        })}
      </span>
    </label>
  );
}
