import { useId } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import { dayError, dayMode, type WorkingDay } from "./working-hours-draft";

export function WorkingDayMode({
  value,
  label,
  disabled,
  onChange,
  className,
}: {
  value: WorkingDay;
  label: string;
  disabled: boolean;
  onChange: (value: WorkingDay) => void;
  className?: string;
}) {
  const { t } = useTranslation("agents");
  return (
    <Select
      ariaLabel={t("workingHours.dayMode", { day: label })}
      className={cn("w-44 min-w-0 rounded-lg", className)}
      disabled={disabled}
      onValueChange={(mode) => onChange(dayMode(mode as WorkingDay["mode"]))}
      options={[
        { value: "all_day", label: t("workingHours.allDay") },
        { value: "hours", label: t("workingHours.customHours") },
        { value: "off", label: t("workingHours.off") },
      ]}
      value={value.mode ?? "all_day"}
    />
  );
}

export function WorkingDayTimes({
  value,
  label,
  disabled,
  onChange,
  className,
}: {
  value: WorkingDay;
  label: string;
  disabled: boolean;
  onChange: (value: WorkingDay) => void;
  className?: string;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  if (value.mode !== "hours") return null;
  const error = dayError(value);
  return (
    <div className={className}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <Input
          aria-describedby={error ? id : undefined}
          aria-invalid={Boolean(error)}
          aria-label={t("workingHours.startFor", { day: label })}
          className="min-h-10 min-w-0 rounded-lg px-2.5 tabular-nums"
          disabled={disabled}
          onChange={(event) =>
            onChange({ ...value, start_time: event.target.value })
          }
          required
          step={60}
          type="time"
          value={value.start_time ?? ""}
        />
        <span aria-hidden="true" className="text-muted">
          –
        </span>
        <Input
          aria-describedby={error ? id : undefined}
          aria-invalid={Boolean(error)}
          aria-label={t("workingHours.endFor", { day: label })}
          className="min-h-10 min-w-0 rounded-lg px-2.5 tabular-nums"
          disabled={disabled}
          onChange={(event) =>
            onChange({ ...value, end_time: event.target.value })
          }
          required
          step={60}
          type="time"
          value={value.end_time ?? ""}
        />
      </div>
      {error ? (
        <p className="mt-2 text-xs leading-5 text-danger" id={id}>
          {t(`workingHours.${error}`)}
        </p>
      ) : (
        value.start_time! > value.end_time! && (
          <p className="mt-2 text-xs leading-5 text-muted-strong">
            {t("workingHours.overnight")}
          </p>
        )
      )}
    </div>
  );
}
