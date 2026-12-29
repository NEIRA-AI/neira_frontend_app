import * as Popover from "@radix-ui/react-popover";
import { Check, Plus, Search } from "lucide-react";
import {
  useEffect,
  useState,
  type KeyboardEvent,
  type ReactElement,
} from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router";

import { useAuth } from "@/features/auth";
import {
  useAcceptInvitation,
  useDeclineInvitation,
  useIncomingInvitations,
  type IncomingInvitation,
} from "@/features/invitations";
import { CreateWorkspaceDialog, WorkspaceLogo } from "@/features/workspaces";
import { cn } from "@/shared/lib/cn";

import { useRoleLabel } from "./use-role-label";

const rowClassName =
  "flex w-full cursor-pointer items-center rounded-lg text-left text-[13px] leading-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand";
const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);

function InvitationRow({
  invitation,
  onAccepted,
}: {
  invitation: IncomingInvitation;
  onAccepted: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const accept = useAcceptInvitation(invitation.token);
  const decline = useDeclineInvitation(invitation.token);
  const busy = accept.isPending || decline.isPending;
  const actionClassName =
    "h-[25px] cursor-pointer rounded-lg px-2.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50";

  return (
    <div className="px-2 py-[7.5px]">
      <div className="flex items-center gap-2">
        <span className="size-1.5 shrink-0 rounded-full bg-action" />
        <span
          className="min-w-0 flex-1 truncate text-[13px] leading-4 text-ink-70"
          title={invitation.workspace_name}
        >
          {invitation.workspace_name}
        </span>
        <button
          className={cn(actionClassName, "text-ink-70 hover:bg-ink-5")}
          disabled={busy}
          onClick={() => decline.mutate()}
          type="button"
        >
          {t("decline")}
        </button>
        <button
          className={cn(
            actionClassName,
            "bg-brand-20 text-brand hover:bg-brand-20/80",
          )}
          disabled={busy}
          onClick={() => accept.mutate(undefined, { onSuccess: onAccepted })}
          type="button"
        >
          {t("accept")}
        </button>
      </div>
      {(accept.isError || decline.isError) && (
        <p className="mt-1 pl-3.5 text-xs text-danger" role="alert">
          {t("invitationError")}
        </p>
      )}
    </div>
  );
}

/** Lists the user's workspaces and incoming invitations next to its trigger. */
export function WorkspaceSwitcher({
  children,
  collapsed = false,
  mobile = false,
  onNavigate,
}: {
  children: ReactElement;
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation("dashboard");
  const roleLabel = useRoleLabel();
  const { workspaces, workspaceId, selectWorkspace } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const invitations = useIncomingInvitations();
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase();
  const found = workspaces.filter(({ name }) =>
    name.toLocaleLowerCase().includes(query),
  );

  useEffect(() => {
    if (mobile) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.code !== "KeyK" || !(event.metaKey || event.ctrlKey)) return;
      // The desktop sidebar stays mounted, but hidden, on narrow screens.
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      event.preventDefault();
      setOpen((current) => !current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobile]);

  function changeOpen(next: boolean) {
    setOpen(next);
    if (next) void invitations.refetch();
    else setSearch("");
  }

  function finish() {
    changeOpen(false);
    // An open agent, chat or contact belongs to the previous workspace.
    const [section = "", ...details] = pathname.split("/").filter(Boolean);
    if (details.length) void navigate(`/${section}`);
    onNavigate?.();
  }

  function choose(id: string) {
    if (id === workspaceId) return changeOpen(false);
    selectWorkspace(id);
    finish();
  }

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        "input, [data-switcher-item]",
      ),
    );
    const index = items.indexOf(document.activeElement as HTMLElement);
    event.preventDefault();
    items
      .at((index + (event.key === "ArrowDown" ? 1 : -1)) % items.length)
      ?.focus();
  }

  return (
    <>
      <Popover.Root onOpenChange={changeOpen} open={open}>
        <Popover.Trigger asChild>{children}</Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            alignOffset={mobile ? 0 : collapsed ? -17 : -11}
            aria-label={t("workspaces")}
            className="z-[60] flex max-h-[min(600px,calc(100dvh-24px))] w-[min(360px,calc(100vw-24px))] flex-col rounded-xl border border-line bg-surface p-1.5 text-ink shadow-[0_24px_70px_#00000059] outline-none"
            collisionPadding={12}
            onKeyDown={moveFocus}
            side={mobile ? "bottom" : "right"}
            sideOffset={mobile ? 8 : collapsed ? 24 : 31}
          >
            <label className="flex h-10 shrink-0 items-center gap-2.5 px-2">
              <Search aria-hidden="true" className="size-4 shrink-0" />
              <input
                aria-label={t("findWorkspace")}
                className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-70"
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && query && found[0])
                    choose(found[0].id);
                }}
                placeholder={t("findWorkspace")}
                value={search}
              />
              {!mobile && (
                <kbd className="font-sans text-[11px] text-ink-70">
                  {isMac ? "⌘K" : "Ctrl K"}
                </kbd>
              )}
            </label>
            <div className="min-h-0 overflow-y-auto border-t border-line">
              <h2 className="px-2 pt-1.5 pb-1.5 text-[11px] leading-[14px] text-ink-70">
                {t("workspacesCount", { count: workspaces.length })}
              </h2>
              {found.map((workspace) => (
                <button
                  aria-current={workspace.id === workspaceId || undefined}
                  className={cn(
                    rowClassName,
                    "h-9 gap-2.5 px-2 hover:bg-ink-5",
                    workspace.id === workspaceId && "bg-ink-5",
                  )}
                  data-switcher-item
                  key={workspace.id}
                  onClick={() => choose(workspace.id)}
                  type="button"
                >
                  <WorkspaceLogo
                    className="size-5 rounded-[5px] text-[11px]"
                    id={workspace.id}
                    name={workspace.name}
                  />
                  <span className="truncate font-medium">{workspace.name}</span>
                  {workspace.role !== "owner" && (
                    <span className="-ml-1 shrink-0 text-xs text-ink-70">
                      {roleLabel(workspace.role).toLocaleLowerCase()}
                    </span>
                  )}
                  {workspace.id === workspaceId && (
                    <Check
                      aria-hidden="true"
                      className="-ml-1 size-3.5 shrink-0"
                    />
                  )}
                </button>
              ))}
              {!found.length && (
                <p className="px-2 py-2.5 text-[13px] text-ink-70">
                  {t("noWorkspacesFound")}
                </p>
              )}
            </div>
            {invitations.data?.map((invitation) => (
              <div
                className="shrink-0 border-t border-line"
                key={invitation.token}
              >
                <InvitationRow invitation={invitation} onAccepted={finish} />
              </div>
            ))}
            <div className="shrink-0 border-t border-line">
              <button
                className={cn(
                  rowClassName,
                  "h-9 gap-2.5 px-2 text-ink-70 hover:bg-ink-5",
                )}
                data-switcher-item
                onClick={() => {
                  changeOpen(false);
                  setCreating(true);
                }}
                type="button"
              >
                <Plus aria-hidden="true" className="size-4 text-ink" />
                {t("createWorkspace")}
              </button>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      <CreateWorkspaceDialog
        nested
        onCreated={finish}
        onOpenChange={setCreating}
        open={creating}
      />
    </>
  );
}
