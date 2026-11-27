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
  onClose,
  children,
}: {
  title: string;
  description: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation("billing");
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content
          className={cn(
            "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-surface text-ink shadow-2xl outline-none",
            wide ? "max-w-[700px]" : "max-w-[460px]",
          )}
        >
          <div className="relative min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6">
            <Button
              aria-label={t("actions.close")}
              className="absolute top-4 right-4 size-8 min-h-8 rounded-lg bg-ink-5 p-0 text-muted"
              onClick={onClose}
              variant="ghost"
            >
              <X aria-hidden="true" className="size-4" />
            </Button>
            <Dialog.Title className="pr-9 text-xl leading-7 font-semibold">
              {title}
            </Dialog.Title>
            <Dialog.Description className="mt-2 pr-2 text-sm leading-5 text-muted">
              {description}
            </Dialog.Description>
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
