import { Settings } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";

export function ProfileBar({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const { user } = useAuth();
  const name = user?.name?.trim() || user?.email || "";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center border-t border-line pb-[calc(1.125rem+env(safe-area-inset-bottom))]",
        collapsed ? "flex-col-reverse gap-3.5 pt-3" : "gap-2 px-5 pt-[18px]",
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-20 text-xs font-semibold text-brand"
        title={collapsed ? name : undefined}
      >
        {user?.avatar_url ? (
          <img
            alt=""
            className="size-full object-cover"
            referrerPolicy="no-referrer"
            src={user.avatar_url}
          />
        ) : (
          (Array.from(name)[0]?.toLocaleUpperCase() ?? "?")
        )}
      </span>
      {!collapsed && (
        <span
          className="min-w-0 flex-1 truncate text-sm leading-[17px] font-medium"
          title={name}
        >
          {name}
        </span>
      )}
      <Link
        aria-label={t("settings")}
        className="-m-1.5 flex size-[30px] shrink-0 items-center justify-center rounded-lg text-ink-70 hover:bg-ink-5 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
        onClick={onNavigate}
        title={t("settings")}
        to={ROUTES.SETTINGS}
      >
        <Settings aria-hidden="true" className="size-[18px]" />
      </Link>
    </div>
  );
}
