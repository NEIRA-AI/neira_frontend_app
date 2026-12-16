import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import type { AgentCreate } from "../api/agents-api";
import { useTestModels } from "../model/use-agent-test";
import { modelDisplayTitle } from "./model-configuration";
import { testSessionErrorCode } from "./test-session-error";

type SubmitError = "model_unavailable" | "unsupported_model" | "other";

type CreateAgentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: AgentCreate) => Promise<void>;
  pending: boolean;
  workspaceId: string;
};

export function CreateAgentDialog({
  open,
  onOpenChange,
  onSubmit,
  pending,
  workspaceId,
}: CreateAgentDialogProps) {
  const { t } = useTranslation("agents");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [chosenModelId, setChosenModelId] = useState<string | null>(null);
  const [showNameError, setShowNameError] = useState(false);
  const [submitError, setSubmitError] = useState<SubmitError | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const modelInputId = useId();
  const modelErrorId = useId();
  const catalog = useTestModels(workspaceId, open);
  const models = catalog.data?.models ?? [];
  const currentModelId = chosenModelId ?? catalog.data?.default_model_id;
  const currentModel = models.find(({ id }) => id === currentModelId);
  const mustChooseAgain =
    submitError === "unsupported_model" ||
    (catalog.isSuccess && chosenModelId !== null && !currentModel);
  const modelValue = mustChooseAgain ? "" : (currentModel?.id ?? "");
  const canCreate =
    catalog.isSuccess && Boolean(currentModel) && !mustChooseAgain;
  const noModels = catalog.isSuccess && models.length === 0;
  const modelError = catalog.isError
    ? t("chat.modelsError")
    : noModels || submitError === "model_unavailable"
      ? t("createDialog.modelUnavailable")
      : mustChooseAgain
        ? t("createDialog.chosenModelUnavailable")
        : null;

  function resetForm() {
    setName("");
    setDescription("");
    setChosenModelId(null);
    setShowNameError(false);
    setSubmitError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !canCreate) return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      setShowNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    setSubmitError(null);
    try {
      await onSubmit({
        name: trimmedName,
        description: description.trim(),
        ...(chosenModelId === null ? {} : { model_id: chosenModelId }),
      });
    } catch (error) {
      const code = testSessionErrorCode(error);
      if (code === "model_unavailable" || code === "unsupported_model") {
        setSubmitError(code);
        void catalog.refetch();
        return;
      }
      setSubmitError("other");
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!pending) onOpenChange(nextOpen);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-32px)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl outline-none"
          onCloseAutoFocus={resetForm}
        >
          <Dialog.Close asChild>
            <button
              aria-label={t("createDialog.cancel")}
              className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
              disabled={pending}
              type="button"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </Dialog.Close>

          <Dialog.Title className="pr-8 text-lg font-semibold">
            {t("createDialog.title")}
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-muted">
            {t("createDialog.subtitle")}
          </Dialog.Description>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label
              className="block text-sm font-medium text-ink"
              htmlFor="agent-name"
            >
              {t("createDialog.name")}
            </label>
            <Input
              aria-describedby={showNameError ? "agent-name-error" : undefined}
              aria-invalid={showNameError}
              autoComplete="off"
              autoFocus
              className="-mt-2 bg-subtle"
              disabled={pending}
              id="agent-name"
              onChange={(event) => {
                setName(event.target.value);
                if (showNameError) setShowNameError(false);
              }}
              ref={nameInputRef}
              value={name}
            />
            {showNameError && (
              <p
                className="-mt-2 text-sm text-danger"
                id="agent-name-error"
                role="alert"
              >
                {t("createDialog.nameRequired")}
              </p>
            )}

            <label
              className="block text-sm font-medium text-ink"
              htmlFor="agent-description"
            >
              {t("createDialog.description")}
            </label>
            <textarea
              className="-mt-2 min-h-24 w-full resize-y rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-ink outline-none placeholder:text-muted/70 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={pending}
              id="agent-description"
              maxLength={2000}
              onChange={(event) => setDescription(event.target.value)}
              value={description}
            />

            <div className="space-y-2">
              <label
                className="block text-sm font-medium text-ink"
                htmlFor={modelInputId}
              >
                {t("chat.modelLabel")}
              </label>
              <Select
                aria-describedby={modelError ? modelErrorId : undefined}
                ariaLabel={t("chat.modelLabel")}
                className="min-h-12 w-full min-w-0 bg-subtle [&>span:first-child]:truncate"
                contentClassName="max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-y-auto"
                disabled={pending || !catalog.isSuccess || noModels}
                id={modelInputId}
                onValueChange={(id) => {
                  if (!id || id === modelValue) return;
                  setChosenModelId(id);
                  setSubmitError(null);
                }}
                options={models.map((model) => ({
                  value: model.id,
                  label: modelDisplayTitle(
                    model.label,
                    model.provider,
                    model.id,
                  ),
                  textValue: model.label || model.id,
                }))}
                placeholder={t(
                  catalog.isPending
                    ? "createDialog.modelsLoading"
                    : "createDialog.chooseModel",
                )}
                value={modelValue}
              />
              {modelError && (
                <p
                  className="text-sm text-danger"
                  id={modelErrorId}
                  role="alert"
                >
                  {modelError}
                </p>
              )}
              {(catalog.isError || noModels) && (
                <Button
                  disabled={catalog.isFetching || pending}
                  onClick={() => void catalog.refetch()}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  {t("chat.retry")}
                </Button>
              )}
            </div>

            {submitError === "other" && (
              <p className="text-sm text-danger" role="alert">
                {t("createDialog.submitError")}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button
                disabled={pending}
                onClick={() => onOpenChange(false)}
                type="button"
                variant="outline"
              >
                {t("createDialog.cancel")}
              </Button>
              <Button disabled={pending || !canCreate} type="submit">
                {pending
                  ? t("createDialog.submitting")
                  : t("createDialog.submit")}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
