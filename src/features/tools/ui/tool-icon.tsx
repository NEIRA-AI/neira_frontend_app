import { Bell, Clock3, Wrench } from "lucide-react";

import { cn } from "@/shared/lib/cn";

export function ToolIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const Icon = icon === "clock" ? Clock3 : icon === "bell" ? Bell : Wrench;
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}
