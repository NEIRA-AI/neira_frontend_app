import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

type CreateAgentValues = {
  name: string;
  description: string;
};

type CreateAgentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: CreateAgentValues) => Promise<void>;
  pending: boolean;
  error?: string | null;
};

export function CreateAgentDialog({
  open,
  onOpenChange,
  onSubmit,
  pending,
  error,
}: CreateAgentDialogProps) {
  const { t } = useTranslation("agents");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [showNameError, setShowNameError] = useState(false);
  const [showSubmitError, setShowSubmitError] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  function resetForm() {
    setName("");
    setDescription("");
    setShowNameError(false);
    setShowSubmitError(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      setShowNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    setShowSubmitError(false);
    try {
      await onSubmit({ name: trimmedName, description: description.trim() });
    } catch {
      setShowSubmitError(true);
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
          className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-32px)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl outline-none"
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

            {(error || showSubmitError) && (
              <p className="text-sm text-danger" role="alert">
                {error || t("createDialog.submitError")}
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
              <Button disabled={pending} type="submit">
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
