import { isAxiosError } from "axios";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  ToolIcon,
  toolText,
  type ToolCatalogRead,
  type ToolSelection,
} from "@/features/tools";
import { Button } from "@/shared/ui/button";
import { SideDrawer } from "@/shared/ui/side-drawer";
import { Switch } from "@/shared/ui/switch";

import type { AgentToolsRead } from "../api/agent-tools-api";
import { useUpdateAgentTools } from "../model/use-update-agent-tools";

export function AgentToolDrawer({
  agentId,
  workspaceId,
  tool,
  selection,
  configuration,
  onClose,
  onRefresh,
}: {
  agentId: string;
  workspaceId: string;
  tool: ToolCatalogRead;
  selection: ToolSelection;
  configuration: AgentToolsRead;
  onClose: () => void;
  onRefresh: () => void;
}) {
  const { t, i18n } = useTranslation("tools");
  const [actions, setActions] = useState(selection.enabled_actions);
  const [enabled, setEnabled] = useState(selection.enabled);
  const update = useUpdateAgentTools(workspaceId, agentId);
  const conflict =
    isAxiosError(update.error) && update.error.response?.status === 409;
  const dirty =
    selection.enabled !== enabled ||
    JSON.stringify([...actions].sort()) !==
      JSON.stringify([...selection.enabled_actions].sort());

  async function save(remove = false) {
    try {
      await update.mutateAsync({
        expected_revision: configuration.revision,
        tools: remove
          ? configuration.tools.filter((item) => item.tool_id !== tool.id)
          : configuration.tools.map((item) =>
              item.tool_id === tool.id
                ? {
                    ...item,
                    enabled,
                    enabled_actions: actions,
                  }
                : item,
            ),
      });
      onClose();
    } catch {
      // Keep the draft and the recoverable error visible inside the drawer.
    }
  }

  return (
    <SideDrawer
      busy={update.isPending}
      closeLabel={t("close")}
      description={toolText(tool.description, i18n.resolvedLanguage)}
      icon={<ToolIcon icon={tool.icon} />}
      onClose={onClose}
      title={toolText(tool.name, i18n.resolvedLanguage)}
      footer={
        <div>
          {update.isError && (
            <div role="alert" className="mb-4 text-sm leading-5 text-danger">
              <p>{t(conflict ? "conflict" : "saveError")}</p>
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              className="text-danger hover:bg-danger-soft"
              disabled={update.isPending || conflict}
              onClick={() => void save(true)}
              size="sm"
              variant="ghost"
            >
              <Trash2 aria-hidden="true" className="size-4" />
              {t("remove")}
            </Button>
            <Button
              disabled={!dirty || update.isPending || conflict}
              onClick={() => void save()}
            >
              {t(update.isPending ? "saving" : "save")}
            </Button>
          </div>
        </div>
      }
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm font-medium">{t("groupEnabled")}</p>
        <Switch
          checked={enabled}
          disabled={update.isPending}
          label={t("toggle", {
            name: toolText(tool.name, i18n.resolvedLanguage),
          })}
          onCheckedChange={(checked) => {
            setEnabled(checked);
            if (checked && actions.length === 0)
              setActions(tool.actions.map((action) => action.id));
          }}
        />
      </div>
      {tool.id === "time" && (
        <p className="mb-6 text-sm leading-6 text-muted-strong">
          {t("timeContextHint")}
        </p>
      )}
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{t("actionsTitle")}</h3>
        <span className="text-xs text-muted-strong tabular-nums">
          {t("enabledCount", {
            enabled: actions.length,
            total: tool.actions.length,
          })}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted-strong">{t("configurationHint")}</p>
      <ul className="mt-3 divide-y divide-line">
        {tool.actions.map((action) => (
          <li className="flex items-start gap-4 py-5" key={action.id}>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-medium leading-5">
                {toolText(action.name, i18n.resolvedLanguage)}
              </h4>
              <p className="mt-2 text-sm leading-6 text-muted-strong">
                {toolText(action.description, i18n.resolvedLanguage)}
              </p>
            </div>
            <Switch
              checked={actions.includes(action.id)}
              disabled={update.isPending}
              label={t("toggleAction", {
                name: toolText(action.name, i18n.resolvedLanguage),
              })}
              onCheckedChange={(checked) => {
                setActions((current) =>
                  checked
                    ? [...current, action.id]
                    : current.filter((id) => id !== action.id),
                );
                if (checked) setEnabled(true);
                else if (actions.length === 1) setEnabled(false);
              }}
            />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-5 text-muted-strong">
        {t("newTestsHint")}
      </p>
    </SideDrawer>
  );
}
