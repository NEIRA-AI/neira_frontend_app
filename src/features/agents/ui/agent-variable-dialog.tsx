import * as Dialog from "@radix-ui/react-dialog";
import { isAxiosError } from "axios";
import { X } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import type { AgentVariableRead } from "../api/agents-api";
import { useCreateAgentVariable } from "../model/use-create-agent-variable";
import { useDeleteAgentVariable } from "../model/use-delete-agent-variable";
import { useUpdateAgentVariable } from "../model/use-update-agent-variable";
import { VariableHelp } from "./variable-help";

const variableNamePattern = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;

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
  const [nameError, setNameError] = useState(false);
  const id = useId();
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
    if (!variableNamePattern.test(name)) {
      setNameError(true);
      nameRef.current?.focus();
      return;
    }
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
          aria-describedby={undefined}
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
          <form
            className="mt-5 space-y-4"
            noValidate
            onSubmit={(event) => void submit(event)}
          >
            <div>
              <div className="mb-1.5 flex items-center gap-1">
                <label className="text-sm font-medium" htmlFor={`${id}-name`}>
                  {t("variables.name")}
                </label>
                <VariableHelp label={t("variables.nameHelp")}>
                  {t("variables.nameHint")}
                </VariableHelp>
              </div>
              <Input
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                disabled={pending}
                id={`${id}-name`}
                maxLength={64}
                onChange={(event) => {
                  const next = event.target.value;
                  if (next === "" || variableNamePattern.test(next)) {
                    setName(next);
                    setNameError(false);
                  } else {
                    setNameError(true);
                  }
                }}
                pattern="[A-Za-z_][A-Za-z0-9_]{0,63}"
                placeholder="company_name"
                required
                ref={nameRef}
                value={name}
                aria-invalid={nameError}
                aria-describedby={nameError ? `${id}-name-error` : undefined}
              />
              {nameError && (
                <p
                  className="mt-1.5 text-xs leading-5 text-danger"
                  id={`${id}-name-error`}
                  role="alert"
                >
                  {t("variables.nameHint")}
                </p>
              )}
            </div>
            <div>
              <label
                className="mb-1.5 block text-sm font-medium"
                htmlFor={`${id}-value`}
              >
                {t("variables.value")}
              </label>
              <textarea
                className="min-h-28 w-full resize-y rounded-xl border border-line bg-surface px-3 py-2 text-sm leading-6 text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:opacity-50"
                disabled={pending}
                id={`${id}-value`}
                onChange={(event) => setValue(event.target.value)}
                placeholder={t("variables.valuePlaceholder")}
                value={value}
              />
            </div>
            {error && (
              <p className="text-sm text-danger" role="alert">
                {t(`variables.${error}`)}
              </p>
            )}
            <div className="flex justify-end gap-2 pt-1">
              <Button disabled={pending} onClick={onClose} variant="ghost">
                {t("cancel")}
              </Button>
              <Button
                disabled={
                  pending ||
                  nameError ||
                  !name ||
                  Boolean(
                    variable &&
                    name === variable.name &&
                    value === variable.value,
                  )
                }
                type="submit"
              >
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
