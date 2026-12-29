import { ChevronRight, PanelLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router";

import { useAuth } from "@/features/auth";
import { useUnreadChatCount } from "@/features/chats";
import channelsIcon from "@/shared/assets/channels.svg";
import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { NeiraLogo } from "@/shared/ui/logo";
import { MaskIcon } from "@/shared/ui/mask-icon";
import { SideTooltip } from "@/shared/ui/tooltip";

import agentIcon from "../assets/agent.svg";
import beginningIcon from "../assets/beginning.svg";
import booksIcon from "../assets/books.svg";
import knowledgeIcon from "../assets/knowledge.svg";
import messagesIcon from "../assets/messages.svg";
import paymentIcon from "../assets/payment.svg";
import statisticIcon from "../assets/statistic.svg";
import { ProfileBar } from "./profile-bar";
import { WorkspaceBlock, WorkspaceCompact } from "./workspace-block";

type NavigationItem = {
  icon: string;
  label: string;
  /** Sections without a page yet stay visible but disabled. */
  to?: string;
  unreadCount?: number;
  unreadLabel?: string;
};

export function SidebarLogo({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      aria-label="NEIRA"
      className="flex items-center focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      onClick={onNavigate}
      to={ROUTES.DASHBOARD}
    >
      <NeiraLogo
        className={collapsed ? "w-8 dark:invert" : "w-20"}
        variant={collapsed ? "mark" : "dark"}
      />
    </Link>
  );
}

function SidebarNavigationItem({
  collapsed,
  item,
  onNavigate,
}: {
  collapsed: boolean;
  item: NavigationItem;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const { icon, label, to, unreadCount = 0, unreadLabel } = item;
  const base =
    "relative flex h-[41px] w-full items-center gap-3 border-l-4 border-transparent pr-3 pl-5 text-left text-sm leading-none font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand";
  const content = (
    <>
      <MaskIcon src={icon} />
      {!collapsed && <span className="min-w-0 flex-1 truncate">{label}</span>}
      {unreadCount > 0 && (
        <Badge
          aria-label={unreadLabel}
          className={
            collapsed
              ? "absolute top-1 right-3 min-w-4 justify-center px-1 py-0.5 text-[10px]"
              : "min-w-5 justify-center px-1.5 py-1 text-[11px]"
          }
          tone="brand"
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </Badge>
      )}
    </>
  );

  if (!to) {
    return (
      <button
        aria-label={collapsed ? label : undefined}
        className={cn(base, "cursor-not-allowed text-muted-strong opacity-50")}
        disabled
        title={collapsed ? `${label} · ${t("comingSoon")}` : t("comingSoon")}
        type="button"
      >
        {content}
      </button>
    );
  }

  return (
    <NavLink
      aria-label={
        collapsed
          ? unreadCount > 0
            ? `${label}, ${unreadLabel}`
            : label
          : undefined
      }
      className={({ isActive }) =>
        cn(
          base,
          isActive
            ? "border-action bg-brand-20 text-brand"
            : "text-muted-strong hover:bg-ink-5",
        )
      }
      end={to === ROUTES.DASHBOARD}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      to={to}
    >
      {content}
    </NavLink>
  );
}

function Navigation({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const { workspaceId } = useAuth();
  const unreadChats = useUnreadChatCount(workspaceId ?? "").data ?? 0;
  const sections: { label: string; items: NavigationItem[] }[] = [
    {
      label: t("main"),
      items: [
        { label: t("dashboard"), to: ROUTES.DASHBOARD, icon: beginningIcon },
        { label: t("statistics"), icon: statisticIcon },
        { label: t("channels"), to: ROUTES.CHANNELS, icon: channelsIcon },
      ],
    },
    {
      label: t("aiTools"),
      items: [
        { label: t("aiAgents"), to: ROUTES.AGENTS, icon: agentIcon },
        { label: t("knowledgeBase"), icon: booksIcon },
        {
          label: t("messages"),
          to: ROUTES.MESSAGES,
          icon: messagesIcon,
          unreadCount: unreadChats,
          unreadLabel: t("unreadMessages", { count: unreadChats }),
        },
      ],
    },
    {
      label: t("system"),
      items: [
        { label: t("billing"), to: ROUTES.BILLING, icon: paymentIcon },
        { label: t("documentation"), icon: knowledgeIcon },
      ],
    },
  ];

  return (
    <nav
      aria-label={t("navigation")}
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-y-auto py-2",
        !collapsed && "gap-2",
      )}
    >
      {sections.map(({ items, label }, index) => (
        <section
          aria-label={label}
          className={cn("shrink-0", collapsed ? "pb-1" : "py-3")}
          key={label}
        >
          {collapsed ? (
            index > 0 && <hr className="mx-6 mt-1 mb-3 border-line" />
          ) : (
            <h2 className="mb-2 px-6 text-xs leading-[15px] text-ink-70">
              {label}
            </h2>
          )}
          {items.map((item) => (
            <SidebarNavigationItem
              collapsed={collapsed}
              item={item}
              key={item.label}
              onNavigate={onNavigate}
            />
          ))}
        </section>
      ))}
    </nav>
  );
}

export function Sidebar({
  collapsed = false,
  mobile = false,
  onNavigate,
  onToggle,
}: {
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
  onToggle?: () => void;
}) {
  const { t } = useTranslation("dashboard");

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface text-ink">
      <div
        className={cn(
          "relative flex h-20 shrink-0 items-center",
          collapsed ? "justify-center" : "pr-2 pl-5",
        )}
      >
        <SidebarLogo collapsed={collapsed} onNavigate={onNavigate} />
        {onToggle &&
          (collapsed ? (
            <SideTooltip content={t("expandSidebar")}>
              <button
                aria-label={t("expandSidebar")}
                className="absolute top-[30px] -right-3 z-10 flex size-6 cursor-pointer items-center justify-center rounded-full border border-line bg-subtle text-ink shadow-md hover:bg-action hover:text-action-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={onToggle}
                type="button"
              >
                <ChevronRight aria-hidden="true" className="size-3.5" />
              </button>
            </SideTooltip>
          ) : (
            <button
              aria-label={t("collapseSidebar")}
              className="ml-auto flex size-9 cursor-pointer items-center justify-center rounded-lg text-ink-70 hover:bg-ink-5 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
              onClick={onToggle}
              title={t("collapseSidebar")}
              type="button"
            >
              <PanelLeft aria-hidden="true" className="size-4" />
            </button>
          ))}
      </div>
      {collapsed ? (
        <>
          <hr className="mx-6 mt-1 mb-3 shrink-0 border-line" />
          <WorkspaceCompact />
        </>
      ) : (
        <WorkspaceBlock mobile={mobile} onNavigate={onNavigate} />
      )}
      <Navigation collapsed={collapsed} onNavigate={onNavigate} />
      <ProfileBar collapsed={collapsed} onNavigate={onNavigate} />
    </div>
  );
}
