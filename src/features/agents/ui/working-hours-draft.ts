import type { components } from "@/shared/api/generated/schema";

import type { AgentWorkingHoursRead } from "../api/agent-working-hours-api";

export type WorkingDay = Pick<
  components["schemas"]["WeeklyWorkingDay"],
  "mode" | "start_time" | "end_time"
>;
export type WeeklyWorkingDay = components["schemas"]["WeeklyWorkingDay"];
export type SpecialWorkingDates = components["schemas"]["SpecialWorkingDates"];
export type WorkingHoursDraft = {
  timezone: string | null;
  weekly_schedule: WeeklyWorkingDay[];
  special_dates: SpecialWorkingDates[];
};
export const weekdays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export function defaultWorkingHours(): WorkingHoursDraft {
  return {
    timezone: null,
    weekly_schedule: weekdays.map((_, weekday) => ({
      weekday,
      ...dayMode("all_day"),
    })),
    special_dates: [],
  };
}

export function dayMode(mode: WorkingDay["mode"]): WorkingDay {
  return {
    mode,
    start_time: mode === "hours" ? "09:00" : null,
    end_time: mode === "hours" ? "18:00" : null,
  };
}

export function workingHoursDraft(
  value: AgentWorkingHoursRead,
): WorkingHoursDraft {
  return {
    timezone: value.timezone ?? null,
    weekly_schedule: (
      value.weekly_schedule ?? defaultWorkingHours().weekly_schedule
    ).map((day) => ({
      weekday: day.weekday,
      mode: day.mode,
      start_time: day.start_time ?? null,
      end_time: day.end_time ?? null,
    })),
    special_dates: (value.special_dates ?? []).map((item) => ({
      start_date: item.start_date,
      end_date: item.end_date,
      mode: item.mode,
      start_time: item.start_time ?? null,
      end_time: item.end_time ?? null,
    })),
  };
}

const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
export function dayError(day: WorkingDay) {
  if (day.mode !== "hours") return null;
  if (
    !timePattern.test(day.start_time ?? "") ||
    !timePattern.test(day.end_time ?? "")
  )
    return "timeRequired";
  return day.start_time === day.end_time ? "equalHours" : null;
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function specialDateError(item: SpecialWorkingDates) {
  if (!validDate(item.start_date) || !validDate(item.end_date))
    return "dateRequired";
  if (item.end_date < item.start_date) return "dateOrder";
  return dayError(item);
}

export function datesOverlap(items: SpecialWorkingDates[]) {
  const sorted = items
    .filter((item) => validDate(item.start_date) && validDate(item.end_date))
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
  return sorted.some(
    (item, i) => i > 0 && item.start_date <= sorted[i - 1]!.end_date,
  );
}

export function scheduleValid(draft: WorkingHoursDraft) {
  return (
    !draft.weekly_schedule.some(dayError) &&
    !draft.special_dates.some(specialDateError) &&
    !datesOverlap(draft.special_dates)
  );
}
