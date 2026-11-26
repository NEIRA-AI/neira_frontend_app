import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

export function BillingDialog({
  title,
  description,
  wide = false,
  busy = false,
  onClose,
  children,
  visual,
}: {
  title: string;
  description?: string;
  wide?: boolean;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
  visual?: ReactNode;
}) {
  const { t } = useTranslation("billingPreview");
  return (
    <Dialog.Root open onOpenChange={(open) => !open && !busy && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content
          aria-busy={busy}
          {...(description ? {} : { "aria-describedby": undefined })}
          className={cn(
            "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-surface text-ink shadow-2xl outline-none",
            wide ? "max-w-[700px]" : "max-w-[460px]",
          )}
          onEscapeKeyDown={(event) => busy && event.preventDefault()}
          onInteractOutside={(event) => busy && event.preventDefault()}
        >
          <div className="relative min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6">
            <Button
              aria-label={t("actions.close")}
              className="absolute top-4 right-4 size-8 min-h-8 rounded-lg bg-ink-5 p-0 text-muted"
              disabled={busy}
              onClick={onClose}
              variant="ghost"
            >
              <X aria-hidden="true" className="size-4" />
            </Button>
            {visual && (
              <div className="mx-auto mb-4 mt-2 flex min-h-[120px] items-center justify-center">
                {visual}
              </div>
            )}
            <Dialog.Title
              className={cn(
                "text-xl font-semibold leading-7",
                visual ? "text-center" : "pr-9",
              )}
            >
              {title}
            </Dialog.Title>
            {description && (
              <Dialog.Description
                className={cn(
                  "mt-2 text-sm leading-5 text-muted",
                  visual ? "text-center" : "pr-2",
                )}
              >
                {description}
              </Dialog.Description>
            )}
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
