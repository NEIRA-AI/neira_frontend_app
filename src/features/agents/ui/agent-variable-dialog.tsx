import * as Dialog from "@radix-ui/react-dialog";
import { isAxiosError } from "axios";
import { X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import type { AgentVariableRead } from "../api/agents-api";
import { useCreateAgentVariable } from "../model/use-create-agent-variable";
import { useDeleteAgentVariable } from "../model/use-delete-agent-variable";
import { useUpdateAgentVariable } from "../model/use-update-agent-variable";

type VariableDialogProps = {
  variable: AgentVariableRead | null;
  workspaceId: string;
  agentId: string;
  onClose: () => void;
};

export function AgentVariableDialog({
  variable,
  workspaceId,
  agentId,
  onClose,
}: VariableDialogProps) {
  const { t } = useTranslation("agents");
  const [name, setName] = useState(variable?.name ?? "");
  const [value, setValue] = useState(variable?.value ?? "");
  const nameRef = useRef<HTMLInputElement>(null);
  const create = useCreateAgentVariable(workspaceId, agentId);
  const update = useUpdateAgentVariable(workspaceId, agentId);
  const [error, setError] = useState<
    "saveError" | "duplicateError" | "conflictError" | null
  >(null);
  const pending = create.isPending || update.isPending;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    try {
      if (variable)
        await update.mutateAsync({
          id: variable.id,
          name,
          value,
          expected_revision: variable.revision,
        });
      else await create.mutateAsync({ name, value });
      onClose();
    } catch (failure) {
      const code: unknown = isAxiosError(failure)
        ? failure.response?.data?.detail?.code
        : null;
      setError(
        code === "variable_name_exists"
          ? "duplicateError"
          : code === "revision_conflict"
            ? "conflictError"
            : "saveError",
      );
    }
  }

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
      open
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content
          aria-label={t(
            variable ? "variables.editTitle" : "variables.createTitle",
          )}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            nameRef.current?.focus();
          }}
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[480px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-surface p-6 text-ink shadow-xl outline-none"
        >
          <Dialog.Close
            aria-label={t("variables.close")}
            className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand"
            disabled={pending}
          >
            <X aria-hidden="true" className="size-4" />
          </Dialog.Close>
          <Dialog.Title className="pr-8 text-lg font-semibold">
            {t(variable ? "variables.editTitle" : "variables.createTitle")}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-5 text-muted">
            {t("variables.editorDescription")}
          </Dialog.Description>
          <form
            className="mt-5 space-y-4"
            onSubmit={(event) => void submit(event)}
          >
            <div>
              <label
                className="mb-2 block text-sm font-medium"
                htmlFor="variable-name"
              >
                {t("variables.name")}
              </label>
              <Input
                autoComplete="off"
                disabled={pending}
                id="variable-name"
                maxLength={64}
                onChange={(event) => setName(event.target.value)}
                pattern="[A-Za-z_][A-Za-z0-9_]{0,63}"
                placeholder="company_name"
                required
                ref={nameRef}
                value={name}
                aria-describedby="variable-name-help"
              />
              <p
                className="mt-1.5 text-xs leading-5 text-muted"
                id="variable-name-help"
              >
                {t("variables.nameHint")}
              </p>
            </div>
            <div>
              <label
                className="mb-2 block text-sm font-medium"
                htmlFor="variable-value"
              >
                {t("variables.value")}
              </label>
              <textarea
                className="min-h-32 w-full resize-y rounded-xl border border-line bg-surface px-3 py-2 text-sm leading-6 text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:opacity-50"
                disabled={pending}
                id="variable-value"
                onChange={(event) => setValue(event.target.value)}
                placeholder={t("variables.valuePlaceholder")}
                value={value}
              />
            </div>
            {name && (
              <p className="text-xs leading-5 text-muted">
                {t("variables.useInPrompt")}{" "}
                <code className="rounded bg-brand-soft px-1.5 py-0.5 text-brand">{`{{${name}}}`}</code>
              </p>
            )}
            {variable && (
              <p className="text-xs leading-5 text-muted">
                {t("variables.renameHint")}
              </p>
            )}
            {error && (
              <p className="text-sm text-danger" role="alert">
                {t(`variables.${error}`)}
              </p>
            )}
            <div className="flex justify-end gap-2 pt-1">
              <Button disabled={pending} onClick={onClose} variant="ghost">
                {t("cancel")}
              </Button>
              <Button disabled={pending} type="submit">
                {t(pending ? "variables.saving" : "variables.save")}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function DeleteAgentVariableDialog({
  variable,
  workspaceId,
  agentId,
  onClose,
}: VariableDialogProps & { variable: AgentVariableRead }) {
  const { t } = useTranslation("agents");
  const remove = useDeleteAgentVariable(workspaceId, agentId);
  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open && !remove.isPending) onClose();
      }}
      open
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content
          aria-label={t("variables.deleteTitle", { name: variable.name })}
          className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-32px)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-surface p-6 text-ink shadow-xl outline-none"
        >
          <Dialog.Title className="text-lg font-semibold">
            {t("variables.deleteTitle", { name: variable.name })}
          </Dialog.Title>
          <Dialog.Description className="mt-3 text-sm leading-6 text-muted">
            {t("variables.deleteDescription")}
          </Dialog.Description>
          {remove.isError && (
            <p className="mt-3 text-sm text-danger" role="alert">
              {t("variables.deleteError")}
            </p>
          )}
          <div className="mt-5 flex justify-end gap-2">
            <Button
              disabled={remove.isPending}
              onClick={onClose}
              variant="ghost"
            >
              {t("cancel")}
            </Button>
            <Button
              disabled={remove.isPending}
              onClick={() =>
                void remove
                  .mutateAsync(variable.id)
                  .then(onClose)
                  .catch(() => {})
              }
              variant="danger"
            >
              {t("delete")}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
