import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { SideDrawer } from "@/shared/ui/side-drawer";

import type { ToolCatalogRead } from "../api/tools-api";
import { ToolActionName } from "./tool-action-name";
import { ToolIcon } from "./tool-icon";
import { toolText } from "./tool-text";

export function ToolDetailsDrawer({
  tool,
  onClose,
  children,
}: {
  tool: ToolCatalogRead;
  onClose: () => void;
  children?: ReactNode;
}) {
  const { t, i18n } = useTranslation("tools");

  return (
    <SideDrawer
      closeLabel={t("close")}
      description={toolText(tool.description, i18n.resolvedLanguage)}
      icon={<ToolIcon icon={tool.icon} />}
      onClose={onClose}
      title={toolText(tool.name, i18n.resolvedLanguage)}
    >
      {children}
      {tool.actions.length > 0 && (
        <>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">{t("actionsTitle")}</h3>
            <span className="text-xs tabular-nums text-muted-strong">
              {tool.actions.length}
            </span>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {tool.actions.map((action) => (
              <li className="py-5" key={action.id}>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h4 className="text-sm font-medium leading-5">
                    {toolText(action.name, i18n.resolvedLanguage)}
                  </h4>
                  <ToolActionName actionId={action.id} />
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-strong">
                  {toolText(action.description, i18n.resolvedLanguage)}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </SideDrawer>
  );
}
