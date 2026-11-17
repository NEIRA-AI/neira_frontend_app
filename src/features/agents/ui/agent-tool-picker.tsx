import { isAxiosError } from "axios";
import { Check, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { ToolIcon, toolText, type ToolCatalogRead } from "@/features/tools";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { SideDrawer } from "@/shared/ui/side-drawer";

import type { AgentToolsRead } from "../api/agent-tools-api";
import { useUpdateAgentTools } from "../model/use-update-agent-tools";

export function AgentToolPicker({
  agentId,
  workspaceId,
  configuration,
  catalog,
  onClose,
  onRefresh,
  onConfigureCalendar,
}: {
  agentId: string;
  workspaceId: string;
  configuration: AgentToolsRead;
  catalog: ToolCatalogRead[];
  onClose: () => void;
  onRefresh: () => void;
  onConfigureCalendar: (tool: ToolCatalogRead) => void;
}) {
  const { t, i18n } = useTranslation("tools");
  const update = useUpdateAgentTools(workspaceId, agentId);
  const tools = catalog.filter((tool) => tool.actions.length > 0);
  const conflict =
    isAxiosError(update.error) && update.error.response?.status === 409;
  async function add(tool: ToolCatalogRead) {
    if (tool.id === "google_calendar") {
      onConfigureCalendar(tool);
      return;
    }
    try {
      await update.mutateAsync({
        expected_revision: configuration.revision,
        tools: [
          ...configuration.tools,
          {
            tool_id: tool.id,
            enabled: true,
            enabled_actions: tool.actions.map((action) => action.id),
          },
        ],
      });
      onClose();
    } catch {
      // Keep the catalog open so the failed operation can be retried.
    }
  }
  return (
    <SideDrawer
      busy={update.isPending}
      closeLabel={t("close")}
      title={t("addTitle")}
      description={t("addDescription")}
      onClose={onClose}
    >
      {update.isError && (
        <div className="mb-5 text-sm leading-5 text-danger" role="alert">
          <p>{t(conflict ? "conflict" : "saveError")}</p>
          {conflict && (
            <Button className="mt-2" onClick={onRefresh} variant="outline">
              {t("refresh")}
            </Button>
          )}
        </div>
      )}
      {tools.length === 0 ? (
        <p className="text-sm text-muted-strong">{t("empty")}</p>
      ) : (
        <ul className="space-y-4">
          {tools.map((tool) => {
            const added = configuration.tools.some(
              (item) => item.tool_id === tool.id,
            );
            const name = toolText(tool.name, i18n.resolvedLanguage);
            return (
              <li className="rounded-xl border border-line p-4" key={tool.id}>
                <div className="flex items-center gap-3">
                  <ToolIcon icon={tool.icon} />
                  <h3 className="min-w-0 text-sm font-semibold">{name}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-strong">
                  {toolText(tool.description, i18n.resolvedLanguage)}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-strong">
                    {t("actionsCount", { count: tool.actions.length })}
                  </span>
                  <Button
                    aria-label={added ? t("added") : t("addTool", { name })}
                    disabled={
                      added || !tool.ready || update.isPending || conflict
                    }
                    onClick={() => void add(tool)}
                    size="sm"
                    variant={added ? "outline" : "secondary"}
                  >
                    {added ? (
                      <Check aria-hidden="true" className="size-4" />
                    ) : (
                      <Plus aria-hidden="true" className="size-4" />
                    )}
                    {t(added ? "added" : "add")}
                  </Button>
                </div>
                {!tool.ready && (
                  <p className="mt-3 text-xs leading-5 text-muted-strong">
                    {t("unavailable")}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <Button asChild className="mt-6" size="sm" variant="ghost">
        <Link to={ROUTES.TOOLS}>{t("catalog")}</Link>
      </Button>
    </SideDrawer>
  );
}
