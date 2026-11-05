import { isAxiosError } from "axios";
import { Pencil, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  ToolIcon,
  toolText,
  useToolCatalog,
  type ToolCatalogRead,
  type ToolSelection,
} from "@/features/tools";
import { Button } from "@/shared/ui/button";
import { Switch } from "@/shared/ui/switch";

import type { AgentToolsRead } from "../api/agent-tools-api";
import { useAgentTools } from "../model/use-agent-tools";
import { useUpdateAgentTools } from "../model/use-update-agent-tools";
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
  const [editing, setEditing] = useState<{
    tool: ToolCatalogRead;
    selection: ToolSelection;
    configuration: AgentToolsRead;
  } | null>(null);
  const [adding, setAdding] = useState<AgentToolsRead | null>(null);
  const loading = catalog.isPending || bindings.isPending;
  const failed = catalog.isError || bindings.isError;
  const active =
    bindings.data?.tools.filter(
      (item) => item.enabled && item.enabled_actions.length > 0,
    ).length ?? 0;
  const conflict =
    isAxiosError(update.error) && update.error.response?.status === 409;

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
        selection
          ? { ...editing, selection, configuration: result.data }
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
            return (
              <li
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-line p-3"
                key={selection.tool_id}
              >
                <ToolIcon icon={tool.icon} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{name}</p>
                  <p className="mt-1 text-xs text-muted-strong">
                    {selection.enabled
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
      {editing && (
        <AgentToolDrawer
          agentId={agentId}
          configuration={editing.configuration}
          key={`${editing.tool.id}:${editing.configuration.revision}`}
          onClose={() => setEditing(null)}
          onRefresh={() => void refresh()}
          selection={editing.selection}
          tool={editing.tool}
          workspaceId={workspaceId}
        />
      )}
      {adding && catalog.data && (
        <AgentToolPicker
          agentId={agentId}
          catalog={catalog.data}
          configuration={adding}
          key={adding.revision}
          onClose={() => setAdding(null)}
          onRefresh={() => void refresh()}
          workspaceId={workspaceId}
        />
      )}
    </section>
  );
}
