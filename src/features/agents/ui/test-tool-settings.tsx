import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronDown, CircleHelp } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  ToolActionName,
  ToolIcon,
  toolText,
  type ToolCatalogRead,
  type ToolSelection,
} from "@/features/tools";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Switch } from "@/shared/ui/switch";

import { NotificationDeliveryChannels } from "./notification-delivery-channels";
import { changeToolAction } from "./tool-configuration";

export function TestToolSettings({
  tool,
  selection,
  disabled,
  onChange,
}: {
  tool: ToolCatalogRead;
  selection: ToolSelection;
  disabled: boolean;
  onChange: (change: Partial<ToolSelection>) => void;
}) {
  const { t, i18n } = useTranslation("agents");
  const { t: toolT } = useTranslation("tools");
  const [expanded, setExpanded] = useState(false);
  const actionsId = useId();
  const title = toolText(tool.name, i18n.language);
  const calendarTool = tool.id === "google_calendar";
  return (
    <div className="mt-3 border-b border-line pb-3 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2">
        <ToolIcon
          className="size-7 shrink-0 rounded-lg [&>svg]:size-4"
          icon={tool.icon}
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{title}</p>
          {calendarTool && (
            <p className="mt-1 text-xs text-muted-strong">
              {toolT("googleCalendar.testBooking")}
            </p>
          )}
        </div>
        <Switch
          checked={selection.enabled}
          disabled={disabled || (calendarTool && !selection.google_calendar)}
          label={title}
          onCheckedChange={(enabled) =>
            onChange({
              enabled,
              ...(calendarTool && enabled && !selection.enabled_actions.length
                ? { enabled_actions: tool.actions.map(({ id }) => id) }
                : {}),
            })
          }
        />
        <Button
          aria-controls={actionsId}
          aria-expanded={expanded}
          aria-label={t(
            expanded ? "testSessions.hideActions" : "testSessions.showActions",
            { name: title },
          )}
          className="size-9 shrink-0 px-0"
          disabled={disabled}
          onClick={() => setExpanded((value) => !value)}
          size="sm"
          variant="ghost"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-150 ease-out motion-reduce:transition-none",
              expanded && "rotate-180",
            )}
          />
        </Button>
      </div>
      <div
        className="mt-3 space-y-2 pl-1"
        hidden={!expanded}
        id={actionsId}
        role="group"
        aria-label={title}
      >
        {tool.actions.map((action) => (
          <div
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2 gap-y-1 text-xs leading-5"
            key={action.id}
          >
            <input
              checked={selection.enabled_actions.includes(action.id)}
              className="mt-1 accent-brand"
              disabled={disabled || !selection.enabled}
              id={`${actionsId}-${action.id}`}
              onChange={(event) => {
                const enabledActions = changeToolAction(
                  tool.actions,
                  selection.enabled_actions,
                  action.id,
                  event.target.checked,
                );
                onChange({
                  enabled_actions: enabledActions,
                  ...(calendarTool && !enabledActions.length
                    ? { enabled: false }
                    : {}),
                });
              }}
              type="checkbox"
            />
            <label
              className={cn(
                "cursor-pointer",
                selection.enabled ? "text-ink" : "text-muted",
              )}
              htmlFor={`${actionsId}-${action.id}`}
            >
              {toolText(action.name, i18n.language)}
            </label>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  aria-label={t("testSessions.actionHelp", {
                    name: toolText(action.name, i18n.language),
                  })}
                  className="mt-0.5 shrink-0 cursor-help rounded text-muted-strong focus-visible:outline-2 focus-visible:outline-brand"
                  type="button"
                >
                  <CircleHelp aria-hidden="true" className="size-3.5" />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  sideOffset={6}
                  className="z-[70] max-w-64 rounded-lg bg-ink px-3 py-2 text-xs leading-5 text-surface shadow-lg"
                >
                  {toolText(action.description, i18n.language)}
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
            <div className="col-span-2 col-start-2 min-w-0">
              <ToolActionName actionId={action.id} />
            </div>
          </div>
        ))}
        {tool.id === "send_notification" && (
          <div className="mt-3 border-t border-line pt-3">
            <NotificationDeliveryChannels
              test
              value={selection.notification_channels}
              disabled={disabled || !selection.enabled}
              onChange={(notification_channels) =>
                onChange({ notification_channels })
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
