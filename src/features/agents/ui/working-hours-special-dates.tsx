import { CalendarDays, ChevronDown, Plus, Trash2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

import {
  datesOverlap,
  specialDateError,
  type SpecialWorkingDates,
} from "./working-hours-draft";
import { WorkingHoursExceptionEditor } from "./working-hours-exception-editor";

function dateRangeLabel(
  value: SpecialWorkingDates,
  locale: string,
): string | null {
  const start = new Date(`${value.start_date}T00:00:00Z`);
  const end = new Date(`${value.end_date}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return null;
  const format = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  if (value.start_date === value.end_date || Number.isNaN(end.getTime()))
    return format.format(start);
  if (end < start) return `${format.format(start)} — ${format.format(end)}`;
  return format.formatRange(start, end);
}

export function WorkingHoursSpecialDates({
  value,
  disabled,
  onChange,
}: {
  value: SpecialWorkingDates[];
  disabled: boolean;
  onChange: (value: SpecialWorkingDates[]) => void;
}) {
  const { t, i18n } = useTranslation("agents");
  const id = useId();
  const addButton = useRef<HTMLButtonElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(() => {
    const invalid = value.findIndex((item) => specialDateError(item));
    return invalid < 0 ? null : invalid;
  });
  const [newIndex, setNewIndex] = useState<number | null>(null);
  const locale = i18n.resolvedLanguage ?? "ru";
  function change(index: number, next: SpecialWorkingDates) {
    onChange(value.map((item, i) => (i === index ? next : item)));
  }
  return (
    <section aria-labelledby={`${id}-heading`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold" id={`${id}-heading`}>
          {t("workingHours.specialDates")}
        </h3>
        <Button
          disabled={disabled || value.length >= 100}
          ref={addButton}
          size="sm"
          variant="outline"
          onClick={() => {
            setExpandedIndex(value.length);
            setNewIndex(value.length);
            onChange([
              ...value,
              {
                start_date: "",
                end_date: "",
                mode: "off",
                start_time: null,
                end_time: null,
              },
            ]);
          }}
        >
          <Plus aria-hidden="true" className="size-4" />
          {t("workingHours.addDate")}
        </Button>
      </div>
      <p className="mt-2 max-w-prose text-sm leading-6 text-muted-strong">
        {t("workingHours.specialDatesHint")}
      </p>
      {value.length === 0 ? (
        <p className="mt-4 text-sm text-muted">
          {t("workingHours.noSpecialDates")}
        </p>
      ) : (
        <div className="mt-3 divide-y divide-line border-y border-line">
          {value.map((item, index) => {
            const expanded = expandedIndex === index;
            const error = specialDateError(item);
            const overlap =
              Boolean(item.start_date && item.end_date) &&
              value.some(
                (other, otherIndex) =>
                  otherIndex !== index &&
                  other.start_date &&
                  other.end_date &&
                  item.start_date <= other.end_date &&
                  other.start_date <= item.end_date,
              );
            const needsAttention = Boolean(error || overlap);
            const editorId = `${id}-editor-${index}`;
            const dates = dateRangeLabel(item, locale);
            const summary =
              item.mode === "hours" && item.start_time && item.end_time
                ? `${item.start_time} – ${item.end_time}`
                : t(
                    item.mode === "off"
                      ? "workingHours.off"
                      : item.mode === "all_day"
                        ? "workingHours.allDay"
                        : "workingHours.customHours",
                  );
            return (
              <div key={index}>
                <div className="flex items-center gap-1 py-2">
                  <button
                    aria-controls={expanded ? editorId : undefined}
                    aria-expanded={expanded}
                    aria-label={t("workingHours.editException", {
                      name: dates ?? t("workingHours.newException"),
                    })}
                    className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg px-1.5 py-1.5 text-left hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    onClick={() => {
                      setExpandedIndex(expanded ? null : index);
                      setNewIndex(null);
                    }}
                    type="button"
                  >
                    <CalendarDays
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-strong"
                    />
                    <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <span className="min-w-0 text-sm font-medium">
                        {dates ?? t("workingHours.newException")}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 text-xs tabular-nums sm:text-sm",
                          needsAttention && !expanded
                            ? "text-danger"
                            : "text-muted-strong",
                        )}
                      >
                        {needsAttention && !expanded
                          ? t("workingHours.checkException")
                          : summary}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 text-muted-strong",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>
                  <Button
                    aria-label={t("workingHours.removeDate", {
                      number: index + 1,
                    })}
                    className="size-10 shrink-0 px-0 text-muted hover:text-danger"
                    disabled={disabled}
                    variant="ghost"
                    onClick={() => {
                      setExpandedIndex((current) =>
                        current === null || current === index
                          ? null
                          : current > index
                            ? current - 1
                            : current,
                      );
                      setNewIndex(null);
                      onChange(value.filter((_, i) => i !== index));
                      requestAnimationFrame(() => addButton.current?.focus());
                    }}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
                {expanded && (
                  <div id={editorId}>
                    <WorkingHoursExceptionEditor
                      disabled={disabled}
                      focusDate={newIndex === index}
                      number={index + 1}
                      onChange={(next) => change(index, next)}
                      value={item}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      {datesOverlap(value) && (
        <p className="mt-3 text-xs leading-5 text-danger" role="alert">
          {t("workingHours.dateOverlap")}
        </p>
      )}
    </section>
  );
}
