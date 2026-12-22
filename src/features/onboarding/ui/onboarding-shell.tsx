import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import { NeiraLogo } from "./kit";

const SIZE_CLASSES = {
  sm: "max-w-[440px]",
  lg: "max-w-[560px]",
  split: "max-w-[820px]",
} as const;

export function OnboardingShell({
  children,
  title,
  onClose,
  closable = true,
  size = "sm",
}: {
  children: ReactNode;
  title: string;
  onClose: () => void;
  closable?: boolean;
  size?: keyof typeof SIZE_CLASSES;
}) {
  const { t } = useTranslation("onboarding");

  const preventIfLocked = (event: Event) => {
    if (!closable) event.preventDefault();
  };

  return (
    <Dialog.Root onOpenChange={(open) => !open && closable && onClose()} open>
      <Dialog.Portal>
        <Dialog.Overlay className="ob-animate-overlay-in fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-50 flex flex-col items-center overflow-y-auto px-4 py-6 text-ob-text focus:outline-none [&_button:not(:disabled)]:cursor-pointer"
          onEscapeKeyDown={preventIfLocked}
          onInteractOutside={(event) => event.preventDefault()}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">{title}</Dialog.Description>

          <div
            className={cn(
              "ob-animate-pop-in my-auto flex w-full flex-col items-center transition-[max-width] duration-500 ease-out",
              SIZE_CLASSES[size],
            )}
          >
            <NeiraLogo className="mb-5 shrink-0 text-white" width={88} />

            <div
              className={cn(
                "relative w-full overflow-hidden rounded-2xl border-[0.5px] border-white/8 bg-ob-surface shadow-[0_4px_32px_0_rgba(0,0,0,0.32)]",
                size !== "split" && "p-5 sm:p-6",
              )}
            >
              {closable && (
                <button
                  aria-label={t("close")}
                  className="absolute top-4 right-4 z-10 rounded-lg p-1 opacity-60 transition-all hover:bg-ob-field hover:opacity-100 focus:outline-none"
                  onClick={onClose}
                  type="button"
                >
                  <X className="size-4" />
                </button>
              )}
              {children}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
