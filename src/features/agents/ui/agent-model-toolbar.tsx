import { Upload } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import type { AgentRead } from "../api/agents-api";
import { useTestModels } from "../model/use-agent-test";
import { useUpdateAgentModelConfiguration } from "../model/use-update-agent-model-configuration";
import { ModelConfigurationPopover } from "./model-configuration-popover";

export function AgentModelToolbar({
  agent,
  workspaceId,
  canManage,
}: {
  agent: AgentRead;
  workspaceId: string;
  canManage: boolean;
}) {
  const { t } = useTranslation("agents");
  const catalog = useTestModels(workspaceId);
  const update = useUpdateAgentModelConfiguration(workspaceId, agent.id);
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <span className="text-sm text-muted">{t("chat.modelLabel")}</span>
          <ModelConfigurationPopover
            className="max-w-full sm:min-w-56"
            disabled={catalog.isPending}
            models={catalog.data?.models ?? []}
            onApply={async (value) => {
              await update.mutateAsync({
                model_id: value.modelId,
                model_parameters: value.parameters,
                expected_revision: agent.model_config_revision,
              });
              setSaved(true);
            }}
            readOnly={!canManage}
            scope="agent"
            value={{
              modelId: agent.model_id,
              parameters: agent.model_parameters,
            }}
          />
          {saved && (
            <span className="text-xs text-success-ink" role="status">
              {t("modelConfiguration.saved")}
            </span>
          )}
        </div>
        {canManage && (
          <span
            className="cursor-not-allowed"
            title={t("modelConfiguration.publishUnavailable")}
          >
            <Button disabled size="sm">
              <Upload aria-hidden="true" className="size-4" />
              {t("modelConfiguration.publish")}
            </Button>
          </span>
        )}
      </div>
      {catalog.isError && (
        <p className="text-xs text-danger" role="alert">
          {t("chat.modelsError")}{" "}
          <button
            className="cursor-pointer underline"
            onClick={() => void catalog.refetch()}
            type="button"
          >
            {t("retry")}
          </button>
        </p>
      )}
    </div>
  );
}
