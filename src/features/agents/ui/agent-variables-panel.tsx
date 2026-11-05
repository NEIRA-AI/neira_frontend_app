import { Check, Copy, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import type { AgentVariableRead } from "../api/agents-api";
import { useAgentVariables } from "../model/use-agent-variables";
import {
  AgentVariableDialog,
  DeleteAgentVariableDialog,
} from "./agent-variable-dialog";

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
  const [copied, setCopied] = useState<string | null>(null);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copy(variable: AgentVariableRead) {
    try {
      await navigator.clipboard.writeText(`{{${variable.name}}}`);
      setCopied(variable.id);
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  }

  return (
    <section
      aria-labelledby="agent-variables-title"
      className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          className="text-base font-semibold text-ink"
          id="agent-variables-title"
        >
          {t("detail.variablesTitle")}
        </h2>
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
      <p className="mt-1 text-xs leading-5 text-muted">
        {t("variables.description")}
      </p>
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
        <ul className="mt-4 divide-y divide-line">
          {variables.data.map((variable) => (
            <li
              className="flex min-w-0 items-start gap-3 py-4 first:pt-0 last:pb-0"
              key={variable.id}
            >
              <div className="min-w-0 flex-1">
                <button
                  aria-label={t("variables.copy", { name: variable.name })}
                  className="inline-flex max-w-full cursor-pointer items-center gap-2 rounded-md bg-brand-soft px-2 py-1 text-xs text-brand focus-visible:outline-2 focus-visible:outline-brand"
                  onClick={() => void copy(variable)}
                  title={t("variables.copy", { name: variable.name })}
                  type="button"
                >
                  <code className="truncate">{`{{${variable.name}}}`}</code>
                  {copied === variable.id ? (
                    <Check aria-hidden="true" className="size-3.5 shrink-0" />
                  ) : (
                    <Copy aria-hidden="true" className="size-3.5 shrink-0" />
                  )}
                </button>
                <p className="mt-2 line-clamp-3 whitespace-pre-wrap break-words text-sm leading-5 text-ink">
                  {variable.value || t("variables.emptyValue")}
                </p>
              </div>
              {canManage && (
                <div className="flex shrink-0 gap-1">
                  <Button
                    aria-label={t("variables.edit", { name: variable.name })}
                    className="size-8 min-h-8 p-0 text-muted"
                    onClick={() => setEditing(variable)}
                    variant="ghost"
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </Button>
                  <Button
                    aria-label={t("variables.delete", { name: variable.name })}
                    className="size-8 min-h-8 p-0 text-muted hover:text-danger"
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
      {copied && (
        <span className="sr-only" role="status">
          {t("variables.copied")}
        </span>
      )}
      {copyFailed && (
        <p className="mt-2 text-xs text-danger" role="alert">
          {t("variables.copyError")}
        </p>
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
