import { useEffect, useId, useRef } from "react";
import { useTranslation } from "react-i18next";

import { Input } from "@/shared/ui/input";

import { WorkingDayMode, WorkingDayTimes } from "./working-hours-day-controls";
import {
  specialDateError,
  type SpecialWorkingDates,
} from "./working-hours-draft";

export function WorkingHoursExceptionEditor({
  value,
  number,
  disabled,
  focusDate,
  onChange,
}: {
  value: SpecialWorkingDates;
  number: number;
  disabled: boolean;
  focusDate: boolean;
  onChange: (value: SpecialWorkingDates) => void;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  const dateInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focusDate) dateInput.current?.focus();
  }, [focusDate]);
  const error = specialDateError(value);
  const dateError =
    (error === "dateRequired" || error === "dateOrder") &&
    Boolean(value.start_date || value.end_date);
  const label = t("workingHours.specialDateNumber", { number });
  return (
    <div className="space-y-3 pb-4 sm:pl-7">
      <div className="grid grid-cols-2 gap-3">
        <label className="grid min-w-0 gap-1.5 text-xs text-muted-strong">
          {t("workingHours.dateFrom")}
          <Input
            aria-label={t("workingHours.dateFromFor", { number })}
            aria-describedby={dateError ? id : undefined}
            aria-invalid={dateError}
            className="min-h-10 min-w-0 rounded-lg px-2.5 tabular-nums"
            disabled={disabled}
            max="9999-12-31"
            min="0001-01-01"
            ref={dateInput}
            required
            type="date"
            value={value.start_date}
            onChange={(event) => {
              const start_date = event.target.value;
              onChange({
                ...value,
                start_date,
                end_date:
                  !value.end_date || value.end_date === value.start_date
                    ? start_date
                    : value.end_date,
              });
            }}
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-xs text-muted-strong">
          {t("workingHours.dateTo")}
          <Input
            aria-label={t("workingHours.dateToFor", { number })}
            aria-describedby={dateError ? id : undefined}
            aria-invalid={dateError}
            className="min-h-10 min-w-0 rounded-lg px-2.5 tabular-nums"
            disabled={disabled}
            max="9999-12-31"
            min={value.start_date || "0001-01-01"}
            required
            type="date"
            value={value.end_date}
            onChange={(event) =>
              onChange({ ...value, end_date: event.target.value })
            }
          />
        </label>
      </div>
      {dateError && (
        <p className="text-xs leading-5 text-danger" id={id}>
          {t(`workingHours.${error}`)}
        </p>
      )}
      <div className="grid items-start gap-3 sm:grid-cols-[164px_208px]">
        <WorkingDayMode
          className="w-full"
          disabled={disabled}
          label={label}
          value={value}
          onChange={(next) => onChange({ ...value, ...next })}
        />
        <WorkingDayTimes
          disabled={disabled}
          label={label}
          value={value}
          onChange={(next) => onChange({ ...value, ...next })}
        />
      </div>
    </div>
  );
}
