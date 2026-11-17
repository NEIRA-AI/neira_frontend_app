import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Drawer } from "vaul";

import { cn } from "@/shared/lib/cn";

import { Button } from "./button";

export function SideDrawer({
  title,
  description,
  icon,
  headingStatus,
  navigation,
  closeLabel,
  onClose,
  busy = false,
  children,
  footer,
  className,
  wide = false,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  headingStatus?: ReactNode;
  navigation?: ReactNode;
  closeLabel: string;
  onClose: () => void;
  busy?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  wide?: boolean;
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
            "fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col border-l border-line bg-surface text-ink outline-none motion-reduce:animate-none! motion-reduce:transition-none!",
            wide ? "sm:max-w-[720px]" : "sm:max-w-[480px]",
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
          onOpenAutoFocus={
            wide
              ? (event) => {
                  event.preventDefault();
                  contentRef.current?.focus();
                }
              : undefined
          }
          tabIndex={wide ? -1 : undefined}
        >
          <header
            className={cn(
              "shrink-0 p-5",
              wide ? "pb-3 sm:px-7 sm:pt-6" : "sm:p-6",
              !navigation && "border-b border-line",
            )}
          >
            <div className="flex items-start gap-3">
              {icon}
              <div className="min-w-0 flex-1">
                <div
                  className={cn(
                    "flex flex-wrap items-center gap-x-3 gap-y-1",
                    !wide && "pt-1.5",
                  )}
                >
                  <Drawer.Title
                    className={cn(
                      "min-w-0 font-semibold",
                      wide ? "text-xl" : "text-lg",
                    )}
                  >
                    {title}
                  </Drawer.Title>
                  {headingStatus}
                </div>
                {wide && description && (
                  <Drawer.Description className="mt-1 text-sm leading-5 text-muted">
                    {description}
                  </Drawer.Description>
                )}
              </div>
              <Button
                aria-label={closeLabel}
                className={cn(
                  "size-9 shrink-0 p-0 text-muted-strong",
                  wide && "size-10",
                )}
                disabled={busy}
                onClick={onClose}
                variant={wide ? "outline" : "ghost"}
              >
                <X aria-hidden="true" className="size-5" />
              </Button>
            </div>
            {!wide && description && (
              <Drawer.Description className="mt-3 text-sm leading-6 text-muted-strong">
                {description}
              </Drawer.Description>
            )}
          </header>
          {navigation && (
            <div
              className={cn(
                "shrink-0 border-b border-line px-5",
                wide ? "sm:px-7" : "sm:px-6",
              )}
            >
              {navigation}
            </div>
          )}
          <div
            className={cn(
              "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5",
              wide ? "flex flex-col sm:px-7 sm:py-6" : "sm:p-6",
            )}
          >
            {children}
          </div>
          {footer && (
            <footer
              className={cn(
                "shrink-0 border-t border-line px-5",
                wide
                  ? "pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7"
                  : "pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6",
              )}
            >
              {footer}
            </footer>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
