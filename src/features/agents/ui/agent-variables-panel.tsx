import { Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/cn";

import type { AgentVariableRead } from "../api/agents-api";
import { useAgentVariables } from "../model/use-agent-variables";
import {
  AgentVariableDialog,
  DeleteAgentVariableDialog,
} from "./agent-variable-dialog";
import { VariableHelp } from "./variable-help";
import {
  AgentVariableCopyToast,
  type VariableCopyNotice,
} from "./agent-variable-copy-toast";

export function AgentVariablesPanel({
  workspaceId,
  agentId,
  canManage,
}: {
  workspaceId: string;
  agentId: string;
  canManage: boolean;
}) {
  const { t } = useTranslation("agents");
  const variables = useAgentVariables(workspaceId, agentId);
  const [editing, setEditing] = useState<AgentVariableRead | null | undefined>(
    undefined,
  );
  const [deleting, setDeleting] = useState<AgentVariableRead | null>(null);
  const [copyNotice, setCopyNotice] = useState<VariableCopyNotice | null>(null);
  const dismissCopyNotice = useCallback(() => setCopyNotice(null), []);

  async function copy(variable: AgentVariableRead) {
    try {
      await navigator.clipboard.writeText(`{{${variable.name}}}`);
      setCopyNotice({ kind: "success" });
    } catch {
      setCopyNotice({ kind: "error" });
    }
  }

  return (
    <section
      aria-labelledby="agent-variables-title"
      className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-1">
          <h2
            className="text-base font-semibold text-ink"
            id="agent-variables-title"
          >
            {t("detail.variablesTitle")}
          </h2>
          <VariableHelp label={t("variables.help")}>
            {t("variables.description")}
          </VariableHelp>
        </div>
        {canManage && (
          <Button
            disabled={variables.isPending}
            onClick={() => setEditing(null)}
            size="sm"
            variant="ghost"
            className="text-brand"
          >
            <Plus aria-hidden="true" className="size-4" />
            {t("detail.variablesAdd")}
          </Button>
        )}
      </div>
      {variables.isPending ? (
        <div
          aria-busy="true"
          className="mt-4 h-20 animate-pulse rounded-xl bg-subtle"
        />
      ) : variables.isError ? (
        <div className="mt-4 text-sm text-danger" role="alert">
          <p>{t("variables.loadError")}</p>
          <Button
            className="mt-2"
            onClick={() => void variables.refetch()}
            size="sm"
            variant="outline"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("retry")}
          </Button>
        </div>
      ) : variables.data.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-line px-5 py-6 text-center text-sm text-muted">
          {t("variables.empty")}
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-line">
          {variables.data.map((variable) => (
            <li
              className="flex min-w-0 items-center gap-2 py-3"
              key={variable.id}
            >
              <button
                aria-label={t("variables.copy", { name: variable.name })}
                className="inline-flex min-w-0 max-w-[min(40%,24ch)] shrink-0 cursor-pointer items-center gap-2 rounded-md py-1.5 text-xs text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
                onClick={() => void copy(variable)}
                title={t("variables.copy", { name: variable.name })}
                type="button"
              >
                <code className="truncate">{`{{${variable.name}}}`}</code>
              </button>
              <span aria-hidden="true" className="text-sm text-muted-strong">
                —
              </span>
              <p
                className={cn(
                  "min-w-0 flex-1 truncate text-sm leading-5",
                  variable.value ? "text-ink" : "text-muted-strong",
                )}
                title={variable.value || undefined}
              >
                {variable.value || t("variables.emptyValue")}
              </p>
              {canManage && (
                <div className="flex shrink-0 gap-1">
                  <Button
                    aria-label={t("variables.edit", { name: variable.name })}
                    className="size-8 min-h-8 p-0 text-muted-strong"
                    onClick={() => setEditing(variable)}
                    variant="ghost"
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </Button>
                  <Button
                    aria-label={t("variables.delete", { name: variable.name })}
                    className="size-8 min-h-8 p-0 text-muted-strong hover:text-danger"
                    onClick={() => setDeleting(variable)}
                    variant="ghost"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {copyNotice && (
        <AgentVariableCopyToast
          notice={copyNotice}
          onDismiss={dismissCopyNotice}
        />
      )}
      {editing !== undefined && (
        <AgentVariableDialog
          agentId={agentId}
          key={editing?.id ?? "new"}
          onClose={() => setEditing(undefined)}
          variable={editing}
          workspaceId={workspaceId}
        />
      )}
      {deleting && (
        <DeleteAgentVariableDialog
          agentId={agentId}
          onClose={() => setDeleting(null)}
          variable={deleting}
          workspaceId={workspaceId}
        />
      )}
    </section>
  );
}
