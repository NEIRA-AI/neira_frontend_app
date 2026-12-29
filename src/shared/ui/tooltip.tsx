import * as RadixTooltip from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";

/** A hint shown to the right of its trigger. */
export function SideTooltip({
  content,
  children,
  sideOffset = 8,
}: {
  content: ReactNode;
  children: ReactNode;
  sideOffset?: number;
}) {
  return (
    <RadixTooltip.Provider delayDuration={150}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            className="z-50 rounded-lg border border-line bg-subtle px-2.5 py-1.5 text-xs font-medium text-ink"
            side="right"
            sideOffset={sideOffset}
          >
            {content}
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
