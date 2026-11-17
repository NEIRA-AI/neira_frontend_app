import { isAxiosError } from "axios";
import { Check, Trash2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  GoogleCalendarAccount,
  ToolActionName,
  ToolIcon,
  toolText,
  useGoogleCalendarConnection,
  type GoogleCalendarBinding,
  type GoogleCalendarOAuthOutcome,
  type ToolCatalogRead,
  type ToolSelection,
} from "@/features/tools";
import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { SideDrawer } from "@/shared/ui/side-drawer";
import { Switch } from "@/shared/ui/switch";

import type { AgentToolsRead } from "../api/agent-tools-api";
import { useAgentWorkingHours } from "../model/use-agent-working-hours";
import { useUpdateAgentTools } from "../model/use-update-agent-tools";
import { AgentGoogleCalendarClock } from "./agent-google-calendar-clock";
import { AgentGoogleCalendarInstruction } from "./agent-google-calendar-instruction";
import { AgentGoogleCalendarPicker } from "./agent-google-calendar-picker";
import { changeToolAction } from "./tool-configuration";

const tabs = ["connection", "instruction", "actions"] as const;
const maxCalendars = 20;

export function AgentGoogleCalendarDrawer({
  agentId,
  workspaceId,
  tool,
  selection,
  configuration,
  oauthOutcome,
  onClose,
  onRefresh,
}: {
  agentId: string;
  workspaceId: string;
  tool: ToolCatalogRead;
  selection: ToolSelection | null;
  configuration: AgentToolsRead;
  oauthOutcome?: GoogleCalendarOAuthOutcome;
  onClose: () => void;
  onRefresh: () => void;
}) {
  const { t, i18n } = useTranslation("tools");
  const [tab, setTab] = useState<(typeof tabs)[number]>("connection");
  const id = useId();
  const saved = selection?.google_calendar ?? null;
  const [enabled, setEnabled] = useState(selection?.enabled ?? true);
  const [actions, setActions] = useState(
    selection?.enabled_actions ?? tool.actions.map(({ id }) => id),
  );
  const [calendarIds, setCalendarIds] = useState(
    saved?.calendars.map(({ id }) => id) ?? [],
  );
  const [accountKey, setAccountKey] = useState(saved?.account_key);
  const [timezone, setTimezone] = useState(saved?.timezone ?? null);
  const [instruction, setInstruction] = useState(() =>
    saved?.instruction?.trim()
      ? saved.instruction
      : t("googleCalendar.instructionTemplate"),
  );
  const tabBar = useRef<HTMLDivElement>(null);
  const connection = useGoogleCalendarConnection(workspaceId);
  const hours = useAgentWorkingHours(workspaceId, agentId);
  const update = useUpdateAgentTools(workspaceId, agentId);
  const connected =
    connection.data?.status === "connected" && !connection.isError;
  const grant = connected ? connection.data?.account_key : null;
  const sameAccount = Boolean(grant && grant === accountKey);
  const available = connected ? (connection.data?.calendars ?? []) : [];
  const calendars = available.filter(
    (calendar) =>
      calendar.access_role === "owner" ||
      calendar.access_role === "writer" ||
      calendar.access_role === "writerWithoutPrivateAccess",
  );
  const selected = sameAccount
    ? calendars.filter((calendar) => calendarIds.includes(calendar.id))
    : [];
  const previewCalendar =
    calendars.find((calendar) => calendar.primary) ??
    calendars[0] ??
    available.find((calendar) => calendar.primary);
  const timezoneCalendars = selected.length
    ? selected
    : previewCalendar
      ? [previewCalendar]
      : [];
  const calendarLabel = t(
    calendars.length > 1
      ? "googleCalendar.chooseCalendars"
      : "googleCalendar.calendar",
  );
  const missing = sameAccount && calendarIds.length !== selected.length;
  const zone = timezone ?? hours.data?.effective_timezone;
  const active =
    enabled && actions.length > 0 && Boolean(grant || selection?.enabled);
  const conflict =
    isAxiosError(update.error) && update.error.response?.status === 409;
  const errorCode = isAxiosError<{ detail?: { code?: string } }>(update.error)
    ? update.error.response?.data?.detail?.code
    : undefined;
  const next: GoogleCalendarBinding | null =
    grant && selected.length > 0
      ? {
          account_key: grant,
          calendars: selected.map(({ id, name, timezone }) => ({
            id,
            name,
            timezone,
          })),
          timezone,
          instruction,
        }
      : saved;
  const changed =
    JSON.stringify(next) !== JSON.stringify(saved) ||
    active !== selection?.enabled ||
    actions.length !== selection?.enabled_actions.length ||
    actions.some((action) => !selection?.enabled_actions.includes(action));
  const reducing =
    selection &&
    saved &&
    next === saved &&
    (!active || selection.enabled) &&
    actions.every((action) => selection.enabled_actions.includes(action));
  const canSave =
    changed && (Boolean(grant && selected.length > 0) || reducing);

  function selectCalendar(calendarId: string, checked: boolean) {
    if (!grant) return;
    setAccountKey(grant);
    const current = selected.map(({ id }) => id);
    setCalendarIds(
      checked
        ? [...current, calendarId]
        : current.filter((id) => id !== calendarId),
    );
  }

  async function save(remove = false) {
    const others = configuration.tools.filter(
      (item) => item.tool_id !== tool.id,
    );
    const configured: ToolSelection = {
      tool_id: tool.id,
      enabled: active,
      enabled_actions: actions,
      google_calendar: next,
    };
    try {
      await update.mutateAsync({
        expected_revision: configuration.revision,
        tools: remove
          ? others
          : selection
            ? configuration.tools.map((item) =>
                item.tool_id === tool.id ? configured : item,
              )
            : [...others, configured],
      });
      onClose();
    } catch {
      // The draft remains available for correction or retry.
    }
  }

  return (
    <SideDrawer
      busy={update.isPending}
      className="overflow-x-hidden"
      closeLabel={t("close")}
      description={t("googleCalendar.subtitle")}
      icon={<ToolIcon className="sm:size-11" icon={tool.icon} />}
      headingStatus={
        grant && (
          <Badge tone="success">
            <Check aria-hidden="true" className="size-3" />
            {t("googleCalendar.connected")}
          </Badge>
        )
      }
      navigation={
        <div
          aria-label={t("googleCalendar.title")}
          className="flex gap-3 min-[380px]:gap-6"
          ref={tabBar}
          role="tablist"
        >
          {tabs.map((name, index) => (
            <button
              aria-controls={`${id}-panel-${name}`}
              aria-selected={tab === name}
              className={cn(
                "cursor-pointer border-b-2 px-0.5 py-3 text-sm font-medium focus-visible:rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:text-[15px]",
                tab === name
                  ? "border-brand text-ink"
                  : "border-transparent text-muted hover:text-ink",
              )}
              id={`${id}-tab-${name}`}
              key={name}
              onClick={() => setTab(name)}
              onKeyDown={(event) => {
                const positions: Record<string, number> = {
                  ArrowLeft: (index + tabs.length - 1) % tabs.length,
                  ArrowRight: (index + 1) % tabs.length,
                  Home: 0,
                  End: tabs.length - 1,
                };
                const nextIndex = positions[event.key];
                if (nextIndex === undefined) return;
                const nextTab = tabs[nextIndex];
                if (!nextTab) return;
                event.preventDefault();
                setTab(nextTab);
                tabBar.current
                  ?.querySelectorAll("button")
                  .item(nextIndex)
                  ?.focus();
              }}
              role="tab"
              tabIndex={tab === name ? 0 : -1}
              type="button"
            >
              {t(
                name === "actions" ? "actionsTitle" : `googleCalendar.${name}`,
              )}
            </button>
          ))}
        </div>
      }
      onClose={onClose}
      title={t("googleCalendar.title")}
      wide
      footer={
        <div className="space-y-3">
          {update.isError && (
            <div role="alert" className="text-sm leading-5 text-danger">
              <p>
                {t(
                  conflict
                    ? "conflict"
                    : errorCode === "calendar_access_required"
                      ? "googleCalendar.accessRequired"
                      : errorCode === "calendar_connection_required"
                        ? "googleCalendar.connectionRequired"
                        : errorCode === "calendar_connection_unavailable"
                          ? "googleCalendar.loadFailed"
                          : "saveError",
                )}
              </p>
              {conflict && (
                <Button
                  className="mt-2"
                  onClick={onRefresh}
                  size="sm"
                  variant="outline"
                >
                  {t("refresh")}
                </Button>
              )}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-end gap-2">
            {selection && (
              <Button
                aria-label={t("remove")}
                className="mr-auto size-10 p-0 text-danger hover:bg-danger-soft"
                disabled={update.isPending || conflict}
                onClick={() => void save(true)}
                title={t("remove")}
                variant="ghost"
              >
                <Trash2 aria-hidden="true" className="size-4" />
              </Button>
            )}
            <Button
              disabled={update.isPending}
              onClick={onClose}
              variant="ghost"
            >
              {t("googleCalendar.cancel")}
            </Button>
            <Button
              disabled={!canSave || update.isPending || conflict}
              onClick={() => void save()}
            >
              {t(update.isPending ? "saving" : "googleCalendar.save")}
            </Button>
          </div>
        </div>
      }
    >
      <div
        aria-labelledby={`${id}-tab-connection`}
        className="space-y-6"
        hidden={tab !== "connection"}
        id={`${id}-panel-connection`}
        role="tabpanel"
      >
        <div>
          {connected && (
            <h3 className="mb-2.5 text-sm font-semibold">
              {t("googleCalendar.account")}
            </h3>
          )}
          <GoogleCalendarAccount
            agentId={agentId}
            connection={connection}
            disabled={update.isPending}
            oauthOutcome={oauthOutcome}
            workspaceId={workspaceId}
          />
        </div>
        {grant && (
          <section aria-label={calendarLabel} className="space-y-2">
            <h3 className="text-sm font-semibold">{calendarLabel}</h3>
            {calendars.length > 0 ? (
              <>
                <AgentGoogleCalendarPicker
                  calendars={calendars}
                  disabled={update.isPending}
                  label={calendarLabel}
                  limit={maxCalendars}
                  onChange={selectCalendar}
                  selected={selected}
                />
                <p className="text-[13px] leading-5 text-muted">
                  {t(
                    calendars.length > 1
                      ? "googleCalendar.chooseManyHint"
                      : "googleCalendar.chooseHint",
                  )}
                </p>
              </>
            ) : (
              <p className="text-sm leading-6 text-muted" role="status">
                {t("googleCalendar.chooseEmpty")}
              </p>
            )}
            {accountKey && !sameAccount && (
              <p className="text-sm text-warning-ink" role="status">
                {t("googleCalendar.accountChanged")}
              </p>
            )}
            {missing && (
              <p className="text-sm text-warning-ink" role="status">
                {t("googleCalendar.selectionMissing")}
              </p>
            )}
            {selected.length === maxCalendars && (
              <p className="text-xs text-muted">
                {t("googleCalendar.chooseLimit")}
              </p>
            )}
          </section>
        )}
        {connected && tab === "connection" && (
          <AgentGoogleCalendarClock
            calendars={timezoneCalendars}
            disabled={update.isPending}
            hasOverride={timezone !== null}
            onTimezoneChange={setTimezone}
            timezone={grant ? zone : undefined}
          />
        )}
      </div>
      <div
        aria-labelledby={`${id}-tab-instruction`}
        className="flex flex-1 flex-col"
        hidden={tab !== "instruction"}
        id={`${id}-panel-instruction`}
        role="tabpanel"
      >
        <AgentGoogleCalendarInstruction
          disabled={!grant || update.isPending}
          id={`${id}-instruction`}
          onChange={setInstruction}
          value={instruction}
        />
      </div>
      <div
        aria-labelledby={`${id}-tab-actions`}
        hidden={tab !== "actions"}
        id={`${id}-panel-actions`}
        role="tabpanel"
      >
        <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-subtle/35 p-4">
          <div>
            <p className="text-sm font-semibold">
              {t("googleCalendar.enabled")}
            </p>
            <p className="mt-1 text-sm text-muted-strong">
              {t("googleCalendar.actionHint")}
            </p>
          </div>
          <Switch
            checked={active}
            disabled={update.isPending || (!grant && !active)}
            label={t("googleCalendar.enabled")}
            onCheckedChange={(checked) => {
              setEnabled(checked);
              if (checked && actions.length === 0)
                setActions(tool.actions.map(({ id }) => id));
            }}
          />
        </div>
        <ul className="mt-3 divide-y divide-line">
          {tool.actions.map((action) => {
            const name = toolText(action.name, i18n.resolvedLanguage);
            const requires = tool.actions
              .filter((item) => action.requires?.includes(item.id))
              .map((item) => toolText(item.name, i18n.resolvedLanguage));
            return (
              <li className="flex items-start gap-3 py-4" key={action.id}>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1.5 text-sm font-semibold">{name}</h3>
                  <ToolActionName actionId={action.id} />
                  <p className="mt-2 text-sm leading-6 text-muted-strong">
                    {toolText(action.description, i18n.resolvedLanguage)}
                  </p>
                  {requires.length > 0 && (
                    <p className="mt-1 text-xs leading-5 text-muted-strong">
                      {t("googleCalendar.actionRequires", {
                        names: requires.join(", "),
                      })}
                    </p>
                  )}
                </div>
                <Switch
                  checked={actions.includes(action.id)}
                  disabled={update.isPending}
                  label={name}
                  onCheckedChange={(checked) => {
                    const next = changeToolAction(
                      tool.actions,
                      actions,
                      action.id,
                      checked,
                    );
                    if (actions.length === 0 && next.length > 0)
                      setEnabled(true);
                    setActions(next);
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </SideDrawer>
  );
}
