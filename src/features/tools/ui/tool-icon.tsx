import { Bell, Clock3, Wrench, type LucideIcon } from "lucide-react";

import { cn } from "@/shared/lib/cn";
import amoCrmLogo from "../assets/amocrm.svg";
import googleCalendarLogo from "../assets/google-calendar.svg";

const icons: Readonly<Partial<Record<string, LucideIcon>>> = {
  clock: Clock3,
  bell: Bell,
};

export function ToolIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  if (icon === "amocrm") {
    return (
      <img
        alt=""
        className={cn("size-10 shrink-0 rounded-xl object-contain", className)}
        src={amoCrmLogo}
      />
    );
  }
  if (icon === "google_calendar") {
    return (
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface",
          className,
        )}
      >
        <img alt="" className="size-[60%]" src={googleCalendarLogo} />
      </span>
    );
  }
  const Icon = Object.hasOwn(icons, icon) ? (icons[icon] ?? Wrench) : Wrench;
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
