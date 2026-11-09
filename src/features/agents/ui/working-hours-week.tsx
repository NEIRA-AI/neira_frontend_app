import * as Popover from "@radix-ui/react-popover";
import { Copy } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

import { WorkingDayMode, WorkingDayTimes } from "./working-hours-day-controls";
import {
  weekdays,
  type WeeklyWorkingDay,
  type WorkingDay,
} from "./working-hours-draft";

function CopyDay({
  source,
  disabled,
  onCopy,
  className,
}: {
  source: WeeklyWorkingDay;
  disabled: boolean;
  onCopy: (targets: number[]) => void;
  className?: string;
}) {
  const { t } = useTranslation("agents");
  const [open, setOpen] = useState(false);
  const [targets, setTargets] = useState<number[]>([]);
  const [container, setContainer] = useState<HTMLElement>();
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setContainer(
            trigger.current?.closest<HTMLElement>('[role="dialog"]') ??
              undefined,
          );
          setTargets([]);
        }
        setOpen(next);
      }}
    >
      <Popover.Trigger asChild>
        <Button
          aria-label={t("workingHours.copyDay", {
            day: t(
              `workingHours.weekdays.${weekdays[source.weekday] ?? "monday"}`,
            ),
          })}
          className={cn(
            "size-10 shrink-0 px-0 text-muted hover:text-ink",
            className,
          )}
          disabled={disabled}
          ref={trigger}
          title={t("workingHours.copyHours")}
          variant="ghost"
        >
          <Copy aria-hidden="true" className="size-4" />
        </Button>
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <Popover.Content
          align="end"
          aria-label={t("workingHours.copyHours")}
          className="z-50 w-64 rounded-xl border border-line bg-surface p-4 text-ink shadow-lg outline-none"
          collisionPadding={16}
          sideOffset={6}
          onEscapeKeyDown={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <p className="mb-2 text-sm font-semibold">
            {t("workingHours.copyTo")}
          </p>
          <div className="space-y-1">
            {weekdays.map(
              (day, index) =>
                index !== source.weekday && (
                  <label
                    key={day}
                    className="flex min-h-9 cursor-pointer items-center gap-3 text-sm"
                  >
                    <input
                      checked={targets.includes(index)}
                      className="size-4 accent-brand"
                      type="checkbox"
                      onChange={(event) =>
                        setTargets(
                          event.target.checked
                            ? [...targets, index]
                            : targets.filter((value) => value !== index),
                        )
                      }
                    />
                    {t(`workingHours.weekdays.${day}`)}
                  </label>
                ),
            )}
          </div>
          <Button
            className="mt-3 w-full"
            disabled={!targets.length}
            size="sm"
            onClick={() => {
              onCopy(targets);
              setOpen(false);
            }}
          >
            {t("workingHours.copyApply")}
          </Button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function WorkingHoursWeek({
  value,
  disabled,
  onChange,
}: {
  value: WeeklyWorkingDay[];
  disabled: boolean;
  onChange: (value: WeeklyWorkingDay[]) => void;
}) {
  const { t } = useTranslation("agents");
  const change = (index: number, next: WorkingDay) =>
    onChange(
      value.map((item) =>
        item.weekday === index ? { weekday: index, ...next } : item,
      ),
    );
  return (
    <section aria-label={t("workingHours.week")}>
      <h3 className="mb-2 text-sm font-semibold">{t("workingHours.week")}</h3>
      <div className="divide-y divide-line">
        {value.map((day) => {
          const label = t(
            `workingHours.weekdays.${weekdays[day.weekday] ?? "monday"}`,
          );
          return (
            <div
              className="grid grid-cols-[minmax(0,1fr)_164px_36px] items-start gap-x-2 gap-y-2 py-2 sm:grid-cols-[minmax(100px,1fr)_164px_208px_36px]"
              key={day.weekday}
            >
              <span className="min-w-0 pt-2.5 text-sm font-medium">
                {label}
              </span>
              <WorkingDayMode
                className={cn(
                  "w-full",
                  day.mode !== "hours" &&
                    "border-transparent bg-subtle/60 hover:border-line",
                )}
                disabled={disabled}
                label={label}
                onChange={(next) => change(day.weekday, next)}
                value={day}
              />
              <WorkingDayTimes
                className="col-span-2 col-start-1 min-w-0 sm:col-span-1 sm:col-start-3"
                disabled={disabled}
                label={label}
                onChange={(next) => change(day.weekday, next)}
                value={day}
              />
              <CopyDay
                className="col-start-3 row-start-1 sm:col-start-4"
                disabled={disabled}
                source={day}
                onCopy={(targets) =>
                  onChange(
                    value.map((item) =>
                      targets.includes(item.weekday)
                        ? { ...day, weekday: item.weekday }
                        : item,
                    ),
                  )
                }
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
