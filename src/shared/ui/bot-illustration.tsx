import type { LucideIcon } from "lucide-react";

import botImage from "@/shared/assets/neira-bot.png";
import { cn } from "@/shared/lib/cn";

export function BotIllustration({
  icon: Icon,
  tone = "action",
}: {
  icon: LucideIcon;
  tone?: "action" | "warning";
}) {
  return (
    <span aria-hidden="true" className="relative mx-auto mb-7 block w-20">
      <img alt="" className="w-full" src={botImage} />
      <span
        className={cn(
          "absolute -right-5 -bottom-3 flex size-8 items-center justify-center rounded-full border-2 border-surface",
          tone === "warning"
            ? "bg-warning text-surface"
            : "bg-action text-action-ink",
        )}
      >
        <Icon className="size-4" />
      </span>
    </span>
  );
}
