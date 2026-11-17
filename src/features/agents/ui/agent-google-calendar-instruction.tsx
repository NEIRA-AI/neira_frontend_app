import { Info } from "lucide-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

const editorText =
  "m-0 whitespace-pre-wrap break-words px-4 py-4 font-mono text-[13px] leading-5 [scrollbar-gutter:stable] sm:px-[18px]";

export function AgentGoogleCalendarInstruction({
  id,
  value,
  disabled,
  onChange,
}: {
  id: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation("tools");
  const preview = useRef<HTMLPreElement>(null);
  const segments = value.split("/-/");

  return (
    <div className="flex flex-1 flex-col gap-5">
      <p className="shrink-0 text-sm leading-6 text-muted">
        {t("googleCalendar.instructionHint")}
      </p>
      <div className="flex flex-1 flex-col gap-2">
        <label className="shrink-0 text-sm font-semibold" htmlFor={id}>
          {t("googleCalendar.instructionLabel")}
        </label>
        <div className="relative min-h-[250px] flex-1 overflow-hidden rounded-xl border border-ink-20 bg-surface focus-within:border-brand sm:min-h-[min(470px,55dvh)]">
          <pre
            aria-hidden="true"
            className={cn(
              editorText,
              "pointer-events-none absolute inset-0 overflow-hidden text-ink",
            )}
            ref={preview}
          >
            {segments.map((part, index) =>
              index % 2 === 0 ? (
                part
              ) : (
                <span className="text-muted" key={index}>
                  {"/-/"}
                  {part}
                  {index < segments.length - 1 ? "/-/" : ""}
                </span>
              ),
            )}
            {value.endsWith("\n") ? "\u200b" : null}
          </pre>
          <textarea
            aria-describedby={`${id}-help`}
            className={cn(
              editorText,
              "relative block size-full resize-none overflow-y-auto bg-transparent text-transparent caret-ink outline-none selection:bg-brand-20 disabled:cursor-not-allowed",
            )}
            data-vaul-no-drag
            disabled={disabled}
            id={id}
            maxLength={10000}
            onChange={(event) => onChange(event.currentTarget.value)}
            onScroll={(event) => {
              if (preview.current)
                preview.current.scrollTop = event.currentTarget.scrollTop;
            }}
            spellCheck={false}
            value={value}
          />
        </div>
        <p
          className="shrink-0 text-[13px] leading-5 text-muted"
          id={`${id}-help`}
        >
          {t("googleCalendar.instructionComments")}
        </p>
      </div>
      <div className="flex shrink-0 items-start gap-3 rounded-xl border border-info/25 bg-info-soft p-4 text-sm leading-6 text-ink">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-info" />
        <p>{t("googleCalendar.instructionReason")}</p>
      </div>
    </div>
  );
}
