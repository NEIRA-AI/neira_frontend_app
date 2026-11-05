import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/features/auth";
import { Button } from "@/shared/ui/button";

import { toolText } from "./ui/tool-text";
import { useToolCatalog } from "./model/use-tool-catalog";
import { ToolIcon } from "./ui/tool-icon";
import { ToolDetailsDrawer } from "./ui/tool-details-drawer";

export function Component() {
  const { t, i18n } = useTranslation("tools");
  const { workspaceId } = useAuth();
  const catalog = useToolCatalog(workspaceId ?? "");
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  const selectedTool = catalog.data?.find((tool) => tool.id === selectedToolId);

  return (
    <div className="min-h-full bg-page text-ink">
      <header className="border-b border-line px-4 py-6 sm:px-8 lg:px-10">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-strong">
          {t("description")}
        </p>
      </header>
      <div className="px-4 py-6 sm:px-8 lg:px-10">
        {catalog.isPending ? (
          <p className="text-sm text-muted" role="status">
            {t("loading")}
          </p>
        ) : catalog.isError ? (
          <div role="alert" className="text-sm text-danger">
            <p>{t("loadError")}</p>
            <Button
              className="mt-3"
              variant="outline"
              onClick={() => void catalog.refetch()}
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              {t("retry")}
            </Button>
          </div>
        ) : catalog.data.length === 0 ? (
          <p className="text-sm text-muted">{t("empty")}</p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {catalog.data.map((tool) => (
              <li key={tool.id}>
                <button
                  aria-expanded={selectedToolId === tool.id}
                  aria-haspopup="dialog"
                  aria-label={t("viewDetails", {
                    name: toolText(tool.name, i18n.resolvedLanguage),
                  })}
                  className="flex h-full w-full cursor-pointer flex-col rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  onClick={() => setSelectedToolId(tool.id)}
                  type="button"
                >
                  <span className="flex items-center gap-3">
                    <ToolIcon icon={tool.icon} />
                    <span className="text-base font-semibold">
                      {toolText(tool.name, i18n.resolvedLanguage)}
                    </span>
                  </span>
                  <span className="mt-4 text-sm leading-6 text-muted-strong">
                    {toolText(tool.description, i18n.resolvedLanguage)}
                  </span>
                  <span className="mt-auto pt-5 text-xs text-muted-strong">
                    {t("actionsCount", { count: tool.actions.length })}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selectedTool && (
        <ToolDetailsDrawer
          onClose={() => setSelectedToolId(null)}
          tool={selectedTool}
        />
      )}
    </div>
  );
}
