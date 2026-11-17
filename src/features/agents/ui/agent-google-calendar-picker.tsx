import * as Popover from "@radix-ui/react-popover";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import type { GoogleCalendarRead } from "@/features/tools";
import { Button } from "@/shared/ui/button";

export function AgentGoogleCalendarPicker({
  calendars,
  selected,
  limit,
  label,
  disabled,
  onChange,
}: {
  calendars: GoogleCalendarRead[];
  selected: GoogleCalendarRead[];
  limit: number;
  label: string;
  disabled: boolean;
  onChange: (id: string, checked: boolean) => void;
}) {
  const { t } = useTranslation("tools");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [container, setContainer] = useState<HTMLElement>();
  const displayName = (calendar: GoogleCalendarRead) =>
    calendar.primary
      ? t("googleCalendar.primaryCalendar", { name: calendar.name })
      : calendar.name;
  const summary =
    selected.map(displayName).join(", ") ||
    t("googleCalendar.calendarPlaceholder");

  return (
    <Popover.Root
      onOpenChange={(open) => {
        if (open) {
          setContainer(
            triggerRef.current?.closest<HTMLElement>('[role="dialog"]') ??
              undefined,
          );
        }
      }}
    >
      <Popover.Trigger asChild>
        <Button
          aria-label={`${label} — ${summary}`}
          className="min-h-11 w-full justify-between rounded-[10px] border-ink-20 px-3 text-left font-normal"
          disabled={disabled}
          ref={triggerRef}
          title={summary}
          variant="outline"
        >
          <span className="min-w-0 truncate">{summary}</span>
          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 text-muted"
          />
        </Button>
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <Popover.Content
          aria-label={label}
          className="z-[60] max-h-[min(18rem,var(--radix-popover-content-available-height))] w-(--radix-popover-trigger-width) overflow-y-auto rounded-xl border border-line bg-surface shadow-lg"
          collisionPadding={12}
          data-vaul-no-drag
          sideOffset={6}
        >
          <div className="divide-y divide-line">
            {calendars.map((calendar) => {
              const checked = selected.some((item) => item.id === calendar.id);
              return (
                <label
                  className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-subtle focus-within:bg-subtle"
                  key={calendar.id}
                >
                  <input
                    checked={checked}
                    className="size-4 shrink-0 accent-brand-fill"
                    disabled={
                      disabled || (!checked && selected.length >= limit)
                    }
                    onChange={(event) =>
                      onChange(calendar.id, event.currentTarget.checked)
                    }
                    type="checkbox"
                  />
                  <span className="min-w-0 break-words text-sm">
                    <span className="block">{displayName(calendar)}</span>
                    {calendar.name !== calendar.id && (
                      <span className="mt-0.5 block text-xs text-muted">
                        {calendar.id}
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
