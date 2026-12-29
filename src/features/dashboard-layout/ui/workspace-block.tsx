import { ChevronsUpDown, UsersRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { WorkspaceLogo } from "@/features/workspaces";
import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { SideTooltip } from "@/shared/ui/tooltip";

import { useContactsState } from "../model/use-contacts-state";
import { useRoleLabel } from "./use-role-label";
import { WorkspaceSwitcher } from "./workspace-switcher";

const tones = {
  normal: { text: "text-ink", bar: "bg-action", ring: "text-action" },
  low: { text: "text-warning", bar: "bg-warning", ring: "text-warning" },
  empty: { text: "text-danger", bar: "bg-danger", ring: "text-danger" },
} as const;

function useContactsView() {
  const { i18n } = useTranslation("dashboard");
  const { visible, state } = useContactsState();
  const number = new Intl.NumberFormat(i18n.resolvedLanguage);
  return {
    visible,
    level: state?.level ?? ("normal" as const),
    loaded: state !== null,
    remaining: state ? number.format(state.remaining) : "—",
    total: state ? number.format(state.total) : "—",
    share:
      state && state.total > 0 ? Math.min(1, state.remaining / state.total) : 0,
  };
}

export function WorkspaceBlock({
  mobile,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const roleLabel = useRoleLabel();
  const { workspaces, workspaceId } = useAuth();
  const contacts = useContactsView();
  const workspace = workspaces.find(({ id }) => id === workspaceId);
  if (!workspace) return null;
  const tone = tones[contacts.level];

  return (
    <div className="shrink-0 px-3 py-1.5">
      <section
        aria-label={t("currentWorkspace")}
        className={cn(
          "rounded-xl border border-transparent bg-ink-5 p-2.5 has-data-[state=open]:border-action",
          contacts.visible && contacts.level === "empty" && "border-danger",
        )}
      >
        <WorkspaceSwitcher mobile={mobile} onNavigate={onNavigate}>
          <button
            className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            type="button"
          >
            <WorkspaceLogo
              className="size-7 rounded-md text-[13px]"
              id={workspace.id}
              name={workspace.name}
            />
            <span className="min-w-0 flex-1">
              <span
                className="block truncate text-[13px] leading-4 font-medium text-ink"
                title={workspace.name}
              >
                {workspace.name}
              </span>
              <span className="block truncate text-[11px] leading-[14px] text-ink-70">
                {roleLabel(workspace.role)}
              </span>
            </span>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-ink-5 text-ink-70 group-hover:bg-ink-10">
              <ChevronsUpDown aria-hidden="true" className="size-3.5" />
            </span>
          </button>
        </WorkspaceSwitcher>
        {contacts.visible && (
          <div className="mt-2.5 border-t border-line pt-2.5">
            <p className="flex justify-between gap-2 text-xs leading-[15px]">
              <span className="text-ink-70">{t("contacts")}</span>
              <span className={cn("font-medium tabular-nums", tone.text)}>
                {contacts.remaining} / {contacts.total}
              </span>
            </p>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-ink-10">
              <div
                className={cn("h-full rounded-full", tone.bar)}
                style={{ width: `${contacts.share * 100}%` }}
              />
            </div>
            {contacts.level !== "normal" && (
              <Link
                className="mt-2.5 flex h-[29px] items-center justify-center rounded-lg bg-action text-xs font-medium text-action-ink hover:bg-action/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={onNavigate}
                to={ROUTES.BILLING}
              >
                {t("topUp")}
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

/** Collapsed sidebar: the workspace logo and a ring with the contact balance. */
export function WorkspaceCompact() {
  const { t } = useTranslation("dashboard");
  const { workspaces, workspaceId } = useAuth();
  const contacts = useContactsView();
  const workspace = workspaces.find(({ id }) => id === workspaceId);
  if (!workspace) return null;
  const label = `${t("contacts")} ${t("contactsCount", {
    remaining: contacts.remaining,
    total: contacts.total,
  })}`;

  return (
    <div className="flex shrink-0 flex-col items-center gap-2.5 pt-1 pb-[5px]">
      <WorkspaceSwitcher collapsed>
        <button
          aria-label={t("switchWorkspace", { name: workspace.name })}
          className="cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          title={workspace.name}
          type="button"
        >
          <WorkspaceLogo
            className="size-10 rounded-lg text-sm"
            id={workspace.id}
            name={workspace.name}
          />
        </button>
      </WorkspaceSwitcher>
      {contacts.visible && (
        <SideTooltip
          sideOffset={24}
          content={
            <>
              {t("contacts")}{" "}
              <span className="ml-0.5 font-normal text-ink-70">
                {t("contactsCount", {
                  remaining: contacts.remaining,
                  total: contacts.total,
                })}
              </span>
            </>
          }
        >
          <Link
            aria-label={label}
            className="relative flex size-10 items-center justify-center rounded-full text-ink-70 focus-visible:outline-2 focus-visible:outline-brand"
            to={ROUTES.BILLING}
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 size-full -rotate-90"
              fill="none"
              strokeWidth="3"
              viewBox="0 0 40 40"
            >
              <circle className="stroke-ink-10" cx="20" cy="20" r="16.5" />
              {contacts.loaded && (
                <circle
                  className={tones[contacts.level].ring}
                  cx="20"
                  cy="20"
                  pathLength="1"
                  r="16.5"
                  stroke="currentColor"
                  // An empty balance keeps a full ring so its color is visible.
                  strokeDasharray={`${contacts.level === "empty" ? 1 : contacts.share} 1`}
                />
              )}
            </svg>
            <UsersRound aria-hidden="true" className="size-4" />
          </Link>
        </SideTooltip>
      )}
    </div>
  );
}
