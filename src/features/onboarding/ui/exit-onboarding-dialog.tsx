import * as Dialog from "@radix-ui/react-dialog";
import { useTranslation } from "react-i18next";

export function ExitOnboardingDialog({
  open,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation("onboarding");

  return (
    <Dialog.Root onOpenChange={(next) => !next && onCancel()} open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="ob-animate-overlay-in fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" />
        <Dialog.Content
          className="ob-animate-pop-in fixed top-1/2 left-1/2 z-[60] grid w-full max-w-sm -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl border border-ob-field bg-ob-surface p-6 text-ob-text shadow-lg"
          role="alertdialog"
        >
          <div className="flex flex-col space-y-2 text-center sm:text-left">
            <Dialog.Title className="text-base leading-snug font-semibold">
              {t("exit.title")}
            </Dialog.Title>
            <Dialog.Description className="text-sm text-ob-subtle">
              {t("exit.description")}
            </Dialog.Description>
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[10px] border border-ob-field-hover bg-transparent px-4 py-2 text-sm font-medium text-ob-text transition-colors hover:bg-ob-field"
              onClick={onCancel}
              type="button"
            >
              {t("exit.cancel")}
            </button>
            <button
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[10px] bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
              onClick={onConfirm}
              type="button"
            >
              {t("exit.confirm")}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
