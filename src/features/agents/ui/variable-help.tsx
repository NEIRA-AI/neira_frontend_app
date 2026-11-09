import * as Tooltip from "@radix-ui/react-tooltip";
import { CircleHelp } from "lucide-react";
import { useState, type ReactNode } from "react";

export function VariableHelp({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Tooltip.Provider delayDuration={200}>
      <Tooltip.Root open={open} onOpenChange={setOpen}>
        <Tooltip.Trigger asChild>
          <button
            aria-label={label}
            className="grid size-7 shrink-0 cursor-help place-items-center rounded-lg text-muted-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand"
            onClick={(event) => {
              event.preventDefault();
              setOpen(true);
            }}
            type="button"
          >
            <CircleHelp aria-hidden="true" className="size-4" />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            collisionPadding={12}
            sideOffset={6}
            className="z-[70] max-w-72 rounded-lg bg-ink px-3 py-2 text-xs leading-5 text-surface shadow-lg"
          >
            {children}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
