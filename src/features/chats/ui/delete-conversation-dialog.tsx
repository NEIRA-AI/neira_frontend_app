import * as Dialog from "@radix-ui/react-dialog";
import { isAxiosError } from "axios";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

export function DeleteConversationDialog({
  busy,
  error,
  onClose,
  onConfirm,
  restoreFocus,
}: {
  busy: boolean;
  error: Error | null;
  onClose: () => void;
  onConfirm: () => void;
  restoreFocus: () => void;
}) {
  const { t } = useTranslation("chats");
  const status = isAxiosError(error) ? error.response?.status : undefined;
  const errorLabel =
    status === 403
      ? "deleteConversationForbidden"
      : status === 404
        ? "conversationUnavailable"
        : "deleteConversationError";

  return (
    <Dialog.Root onOpenChange={(open) => !open && !busy && onClose()} open>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-overlay" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[70] max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[480px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-surface p-5 text-ink shadow-xl outline-none sm:p-7"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
        >
          <Dialog.Title className="text-xl font-semibold">
            {t("deleteConversationTitle")}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-6 text-muted">
            {t("deleteConversationDescription")}
          </Dialog.Description>
          {error && (
            <p className="mt-4 text-sm text-danger" role="alert">
              {t(errorLabel)}
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Button disabled={busy} onClick={onClose} variant="outline">
              {t("cancelDeleteConversation")}
            </Button>
            <Button disabled={busy} onClick={onConfirm} variant="danger">
              {t(busy ? "deletingConversation" : "deleteConversation")}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
