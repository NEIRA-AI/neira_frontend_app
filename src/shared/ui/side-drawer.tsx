import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Drawer } from "vaul";

import { cn } from "@/shared/lib/cn";

import { Button } from "./button";

export function SideDrawer({
  title,
  description,
  icon,
  closeLabel,
  onClose,
  busy = false,
  children,
  footer,
  className,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  closeLabel: string;
  onClose: () => void;
  busy?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  const previousFocus = useRef(document.activeElement);
  const contentRef = useRef<HTMLDivElement>(null);
  return (
    <Drawer.Root
      autoFocus
      direction="right"
      handleOnly
      open
      dismissible={!busy}
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-overlay motion-reduce:animate-none!" />
        <Drawer.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          aria-busy={busy}
          ref={contentRef}
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col border-l border-line bg-surface text-ink outline-none motion-reduce:animate-none! motion-reduce:transition-none! sm:max-w-[480px]",
            className,
          )}
          onEscapeKeyDown={(event) => {
            // A nested popover owns the first Escape, including when the
            // primitives come from separate dismissable-layer instances.
            if (
              event.target instanceof Element &&
              event.target.closest('[role="dialog"]') !== contentRef.current
            ) {
              event.preventDefault();
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (
              previousFocus.current instanceof HTMLElement &&
              previousFocus.current.isConnected
            )
              previousFocus.current.focus();
          }}
        >
          <header className="shrink-0 border-b border-line p-5 sm:p-6">
            <div className="flex items-start gap-3">
              {icon}
              <Drawer.Title className="min-w-0 flex-1 pt-1.5 text-lg font-semibold">
                {title}
              </Drawer.Title>
              <Button
                aria-label={closeLabel}
                className="size-9 shrink-0 p-0 text-muted-strong"
                disabled={busy}
                onClick={onClose}
                variant="ghost"
              >
                <X aria-hidden="true" className="size-5" />
              </Button>
            </div>
            {description && (
              <Drawer.Description className="mt-3 text-sm leading-6 text-muted-strong">
                {description}
              </Drawer.Description>
            )}
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6">
            {children}
          </div>
          {footer && (
            <footer className="shrink-0 border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
              {footer}
            </footer>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
