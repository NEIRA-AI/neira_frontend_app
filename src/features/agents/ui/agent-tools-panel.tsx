import { isAxiosError } from "axios";
import { Pencil, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

import {
  googleCalendarOAuthOutcome,
  ToolIcon,
  toolText,
  useGoogleCalendarConnection,
  useToolCatalog,
  type ToolCatalogRead,
  type ToolSelection,
} from "@/features/tools";
import { Button } from "@/shared/ui/button";
import { Switch } from "@/shared/ui/switch";

import type { AgentToolsRead } from "../api/agent-tools-api";
import { useAgentTools } from "../model/use-agent-tools";
import { useUpdateAgentTools } from "../model/use-update-agent-tools";
import { AgentGoogleCalendarDrawer } from "./agent-google-calendar-drawer";
import { AgentToolDrawer } from "./agent-tool-drawer";
import { AgentToolPicker } from "./agent-tool-picker";

export function AgentToolsPanel({
  agentId,
  workspaceId,
  canManage,
}: {
  agentId: string;
  workspaceId: string;
  canManage: boolean;
}) {
  const { t, i18n } = useTranslation("tools");
  const catalog = useToolCatalog(workspaceId);
  const bindings = useAgentTools(workspaceId, agentId);
  const update = useUpdateAgentTools(workspaceId, agentId);
  const [searchParams, setSearchParams] = useSearchParams();
  const [editing, setEditing] = useState<{
    tool: ToolCatalogRead;
    selection: ToolSelection | null;
    configuration: AgentToolsRead;
  } | null>(null);
  const [adding, setAdding] = useState<AgentToolsRead | null>(null);
  const calendarTool = catalog.data?.find(
    (tool) => tool.id === "google_calendar",
  );
  const calendarSelection = bindings.data?.tools.find(
    (item) => item.tool_id === "google_calendar",
  );
  const calendarConnection = useGoogleCalendarConnection(
    workspaceId,
    canManage && Boolean(calendarSelection),
  );
  const oauthOutcome = canManage
    ? googleCalendarOAuthOutcome(searchParams, workspaceId)
    : undefined;
  const drawer =
    editing ??
    (oauthOutcome && calendarTool && bindings.data
      ? {
          tool: calendarTool,
          selection: calendarSelection ?? null,
          configuration: bindings.data,
        }
      : null);
  const loading = catalog.isPending || bindings.isPending;
  const failed = catalog.isError || bindings.isError;
  const active =
    bindings.data?.tools.filter(
      (item) => item.enabled && item.enabled_actions.length > 0,
    ).length ?? 0;
  const conflict =
    isAxiosError(update.error) && update.error.response?.status === 409;

  function closeDrawer() {
    setEditing(null);
    if (oauthOutcome) {
      const params = new URLSearchParams(searchParams);
      params.delete("google_calendar");
      params.delete("workspace_id");
      setSearchParams(params, { replace: true });
    }
  }

  async function refresh() {
    const [result] = await Promise.all([bindings.refetch(), catalog.refetch()]);
    if (!result.data) return;
    update.reset();
    if (adding) setAdding(result.data);
    if (editing) {
      const selection = result.data.tools.find(
        (item) => item.tool_id === editing.tool.id,
      );
      setEditing(
        selection || !editing.selection
          ? {
              ...editing,
              selection: selection ?? null,
              configuration: result.data,
            }
          : null,
      );
    }
  }

  async function toggle(
    selection: ToolSelection,
    enabled: boolean,
    tool: ToolCatalogRead,
  ) {
    if (!bindings.data) return;
    if (
      enabled &&
      tool.id === "google_calendar" &&
      (!selection.google_calendar ||
        selection.enabled_actions.length === 0 ||
        selection.google_calendar.account_key !==
          calendarConnection.data?.account_key)
    ) {
      setEditing({ tool, selection, configuration: bindings.data });
      return;
    }
    try {
      await update.mutateAsync({
        expected_revision: bindings.data.revision,
        tools: bindings.data.tools.map((item) =>
          item.tool_id === selection.tool_id
            ? {
                ...item,
                enabled,
                enabled_actions:
                  enabled && item.enabled_actions.length === 0
                    ? tool.actions.map((action) => action.id)
                    : item.enabled_actions,
              }
            : item,
        ),
      });
    } catch {
      // The saved configuration remains visible until a retry succeeds.
    }
  }

  return (
    <section
      aria-labelledby="agent-tools-title"
      className="@container rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="agent-tools-title" className="text-base font-semibold">
          {t("agentTitle")}
        </h2>
        <div className="ml-auto flex items-center gap-3">
          {!loading && !failed && (
            <span className="text-xs text-muted-strong tabular-nums">
              {t("enabledCount", {
                enabled: active,
                total: bindings.data?.tools.length ?? 0,
              })}
            </span>
          )}
          {canManage && (
            <Button
              className="text-brand"
              disabled={loading || failed || update.isPending}
              onClick={() => {
                update.reset();
                if (bindings.data) setAdding(bindings.data);
              }}
              size="sm"
              variant="ghost"
            >
              <Plus aria-hidden="true" className="size-4" />
              {t("add")}
            </Button>
          )}
        </div>
      </div>
      {loading ? (
        <p className="mt-4 text-sm text-muted" role="status">
          {t("loading")}
        </p>
      ) : failed ? (
        <div className="mt-4 text-sm text-danger" role="alert">
          <p>{t("loadError")}</p>
          <Button
            className="mt-2"
            onClick={() => void refresh()}
            size="sm"
            variant="outline"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("retry")}
          </Button>
        </div>
      ) : bindings.data?.tools.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-line px-5 py-6 text-center text-sm leading-6 text-muted-strong">
          {t("emptyAgent")}
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 @2xl:grid-cols-2">
          {bindings.data?.tools.map((selection) => {
            const tool = catalog.data?.find(
              (item) => item.id === selection.tool_id,
            );
            if (!tool) return null;
            const name = toolText(tool.name, i18n.resolvedLanguage);
            const lostCalendarAccess =
              tool.id === "google_calendar" &&
              canManage &&
              calendarConnection.isSuccess &&
              calendarConnection.data.account_key !==
                selection.google_calendar?.account_key;
            return (
              <li
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-line p-3"
                key={selection.tool_id}
              >
                <ToolIcon icon={tool.icon} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{name}</p>
                  <p className="mt-1 text-xs text-muted-strong">
                    {lostCalendarAccess
                      ? t("googleCalendar.reconnect_required")
                      : selection.enabled
                        ? t("activeActions", {
                            enabled: selection.enabled_actions.length,
                            total: tool.actions.length,
                          })
                        : t("disabledGroup")}
                  </p>
                </div>
                {canManage && (
                  <Button
                    aria-label={t("edit", { name })}
                    className="size-8 min-h-8 shrink-0 p-0 text-muted-strong opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
                    disabled={update.isPending}
                    onClick={() => {
                      update.reset();
                      if (bindings.data)
                        setEditing({
                          tool,
                          selection,
                          configuration: bindings.data,
                        });
                    }}
                    title={t("edit", { name })}
                    variant="ghost"
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </Button>
                )}
                <Switch
                  checked={
                    selection.enabled && selection.enabled_actions.length > 0
                  }
                  disabled={!canManage || update.isPending}
                  label={t("toggle", { name })}
                  onCheckedChange={(checked) =>
                    void toggle(selection, checked, tool)
                  }
                />
              </li>
            );
          })}
        </ul>
      )}
      {update.isError && (
        <div className="mt-3 text-sm leading-5 text-danger" role="alert">
          <p>{t(conflict ? "conflict" : "saveError")}</p>
          {conflict && (
            <Button
              className="mt-2"
              onClick={() => void refresh()}
              size="sm"
              variant="outline"
            >
              {t("refresh")}
            </Button>
          )}
        </div>
      )}
      {!canManage && !loading && (
        <p className="mt-3 text-xs text-muted-strong">{t("readOnly")}</p>
      )}
      {drawer?.tool.id === "google_calendar" ? (
        <AgentGoogleCalendarDrawer
          agentId={agentId}
          configuration={drawer.configuration}
          key={`google_calendar:${drawer.configuration.revision}`}
          oauthOutcome={oauthOutcome}
          onClose={closeDrawer}
          onRefresh={() => void refresh()}
          selection={drawer.selection}
          tool={drawer.tool}
          workspaceId={workspaceId}
        />
      ) : drawer?.selection ? (
        <AgentToolDrawer
          agentId={agentId}
          configuration={drawer.configuration}
          key={`${drawer.tool.id}:${drawer.configuration.revision}`}
          onClose={closeDrawer}
          onRefresh={() => void refresh()}
          selection={drawer.selection}
          tool={drawer.tool}
          workspaceId={workspaceId}
        />
      ) : null}
      {adding && catalog.data && (
        <AgentToolPicker
          agentId={agentId}
          catalog={catalog.data}
          configuration={adding}
          key={adding.revision}
          onClose={() => setAdding(null)}
          onConfigureCalendar={(tool) => {
            setEditing({ tool, selection: null, configuration: adding });
            setAdding(null);
          }}
          onRefresh={() => void refresh()}
          workspaceId={workspaceId}
        />
      )}
    </section>
  );
}
