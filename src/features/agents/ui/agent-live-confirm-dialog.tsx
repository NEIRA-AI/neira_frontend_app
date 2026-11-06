import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

export function AgentLiveConfirmDialog({
  title,
  description,
  confirmLabel,
  pending,
  error,
  onConfirm,
  onClose,
  children,
  danger = false,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  pending: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
  children?: ReactNode;
  danger?: boolean;
}) {
  const { t } = useTranslation("agentsLive");
  const previousFocus = useRef(document.activeElement);
  const focusScope = useRef(
    document.activeElement?.closest('[role="dialog"], [role="tabpanel"]'),
  );
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-surface p-5 text-ink outline-none sm:p-6"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const opener = previousFocus.current;
            if (opener instanceof HTMLElement && opener.isConnected) {
              opener.focus();
            } else {
              // Successful actions can remove the row that opened this dialog.
              focusScope.current
                ?.querySelector<HTMLElement>("button:not([disabled]), a[href]")
                ?.focus();
            }
          }}
        >
          <Dialog.Close
            aria-label={t("close")}
            disabled={pending}
            className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-lg text-muted-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50"
          >
            <X aria-hidden="true" className="size-5" />
          </Dialog.Close>
          <Dialog.Title className="pr-10 text-lg font-semibold">
            {title}
          </Dialog.Title>
          <Dialog.Description className="mt-3 text-sm leading-6 text-muted-strong">
            {description}
          </Dialog.Description>
          {children}
          {error && (
            <p className="mt-4 text-sm leading-6 text-danger" role="alert">
              {error}
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Button disabled={pending} variant="outline" onClick={onClose}>
              {t("back")}
            </Button>
            <Button
              disabled={pending}
              variant={danger ? "danger" : "primary"}
              onClick={onConfirm}
            >
              {pending ? t("loading") : confirmLabel}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
