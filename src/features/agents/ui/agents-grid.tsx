import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MoreVertical } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import robot from "@/shared/assets/agent-robot.png";
import { agentDetailsPath } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";

import deleteIcon from "../assets/delete.svg";
import duplicateIcon from "../assets/duplicate.svg";
import editIcon from "../assets/edit.svg";
import pinIcon from "../assets/pin.svg";
import playIcon from "../assets/play.svg";
import plusIcon from "../assets/plus.svg";
import stopIcon from "../assets/stop.svg";
import type { AgentRead } from "../api/agents-api";

export type AgentListAction = "status" | "pin" | "delete";

type AgentsListProps = {
  agents: AgentRead[];
  view: "grid" | "list";
  canManage: boolean;
  onCreate: () => void;
  onAction: (action: AgentListAction, agent: AgentRead) => void;
  busyAgentId?: string;
};

type AgentItemProps = Pick<AgentsListProps, "canManage" | "onAction"> & {
  agent: AgentRead;
  busy: boolean;
};

const relativeDateReference = Date.now();

function AgentAvatar({ agent }: { agent: AgentRead }) {
  const { i18n } = useTranslation("agents");
  return (
    <span
      aria-hidden="true"
      className="relative grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-semibold text-brand"
    >
      {agent.name.trim().charAt(0).toLocaleUpperCase(i18n.language)}
      <span
        className={cn(
          "absolute right-0 bottom-0 size-3 rounded-full border-2 border-surface",
          agent.is_active ? "bg-success" : "bg-danger",
        )}
      />
    </span>
  );
}

function UpdatedAt({ value }: { value: string }) {
  const { t, i18n } = useTranslation("agents");
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return null;
  const days = Math.max(
    0,
    Math.round((relativeDateReference - timestamp) / 86_400_000),
  );
  const relative = new Intl.RelativeTimeFormat(i18n.language, {
    numeric: "auto",
  }).format(-days, "day");
  return <time dateTime={value}>{t("updatedAgo", { relative })}</time>;
}

function SegmentedStatus({ agent, canManage, busy, onAction }: AgentItemProps) {
  const { t } = useTranslation("agents");
  return (
    <div
      aria-label={t("agentStatus", { name: agent.name })}
      className="inline-grid h-7 w-[114px] shrink-0 grid-cols-2 rounded-lg border border-line bg-subtle p-0.5"
      role="group"
    >
      {([false, true] as const).map((active) => (
        <button
          aria-pressed={agent.is_active === active}
          className={cn(
            "relative z-10 cursor-pointer rounded-md text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed",
            agent.is_active === active
              ? active
                ? "bg-success-soft text-success-ink shadow-sm"
                : "bg-danger-soft text-danger shadow-sm"
              : "text-muted hover:text-ink",
          )}
          disabled={!canManage || busy}
          key={String(active)}
          onClick={() => {
            if (agent.is_active !== active) onAction("status", agent);
          }}
          type="button"
        >
          {t(active ? "onShort" : "offShort")}
        </button>
      ))}
    </div>
  );
}

function AgentMenu({ agent, onAction, busy }: AgentItemProps) {
  const { t } = useTranslation("agents");
  const iconClassName =
    "size-4 brightness-0 opacity-70 dark:brightness-100 dark:opacity-100";
  const itemClassName =
    "flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 outline-none data-highlighted:bg-brand-soft data-disabled:cursor-not-allowed data-disabled:opacity-40";
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          aria-label={t("actions", { name: agent.name })}
          className="relative z-10 grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
          disabled={busy}
          type="button"
        >
          <MoreVertical aria-hidden="true" className="size-5" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          className="z-50 min-w-48 rounded-xl border border-line bg-surface p-1 text-sm text-ink shadow-xl"
          sideOffset={6}
        >
          <DropdownMenu.Item asChild>
            <Link className={itemClassName} to={agentDetailsPath(agent.id)}>
              <img alt="" className={iconClassName} src={editIcon} />
              {t("edit")}
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Item className={itemClassName} disabled>
            <img alt="" className={iconClassName} src={duplicateIcon} />
            {t("duplicate")}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={itemClassName}
            onSelect={() => onAction("pin", agent)}
          >
            <img alt="" className={iconClassName} src={pinIcon} />
            {t(agent.is_pinned ? "unpin" : "pin")}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={itemClassName}
            onSelect={() => onAction("status", agent)}
          >
            <img
              alt=""
              className={iconClassName}
              src={agent.is_active ? stopIcon : playIcon}
            />
            {t(agent.is_active ? "stop" : "activate")}
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="my-1 h-px bg-line" />
          <DropdownMenu.Item
            className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-danger outline-none data-highlighted:bg-danger-soft"
            onSelect={() => onAction("delete", agent)}
          >
            <img alt="" className={iconClassName} src={deleteIcon} />
            {t("delete")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function AgentCard({ agent, canManage, onAction, busy }: AgentItemProps) {
  const { t } = useTranslation("agents");
  return (
    <article
      aria-busy={busy}
      className="relative isolate flex min-h-[270px] min-w-0 cursor-pointer flex-col rounded-2xl border border-line bg-surface p-[14px] shadow-sm transition-[border-color,box-shadow] hover:border-brand-20 hover:shadow-md"
    >
      <div className="flex items-center gap-2.5">
        <AgentAvatar agent={agent} />
        <div className="min-w-0 flex-1">
          <Link
            aria-label={t("openAgent", { name: agent.name })}
            className="block cursor-pointer truncate rounded-sm text-sm font-semibold leading-[18px] text-ink after:absolute after:inset-0 after:rounded-2xl hover:text-brand focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand"
            to={agentDetailsPath(agent.id)}
          >
            {agent.name}
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {agent.is_pinned && (
            <img
              alt={t("pinned")}
              className="size-4 shrink-0 brightness-0 opacity-60 dark:brightness-100 dark:opacity-100"
              src={pinIcon}
            />
          )}
          {canManage && (
            <AgentMenu
              agent={agent}
              busy={busy}
              canManage={canManage}
              onAction={onAction}
            />
          )}
        </div>
      </div>
      <p className="mt-5 line-clamp-3 text-xs leading-5 text-muted-strong">
        {agent.description || t("noDescription")}
      </p>
      <div className="mt-auto border-t border-line pt-3 text-[11px] leading-4 text-muted">
        <p className="min-w-0 truncate" title={t("agentId", { id: agent.id })}>
          {t("agentId", { id: agent.id })}
        </p>
        <p className="mt-1">
          <UpdatedAt value={agent.updated_at} />
        </p>
      </div>
      <div className="mt-3 flex justify-start">
        <SegmentedStatus
          agent={agent}
          busy={busy}
          canManage={canManage}
          onAction={onAction}
        />
      </div>
    </article>
  );
}

function AgentRow({ agent, canManage, onAction, busy }: AgentItemProps) {
  const { t } = useTranslation("agents");
  return (
    <article
      aria-busy={busy}
      className="relative isolate flex min-h-40 min-w-0 cursor-pointer flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-[border-color,box-shadow] hover:border-brand-20 hover:shadow-md"
    >
      <div className="flex min-w-0 items-start gap-3">
        <AgentAvatar agent={agent} />
        <div className="min-w-0 flex-1">
          <Link
            aria-label={t("openAgent", { name: agent.name })}
            className="block cursor-pointer truncate rounded-sm text-base font-semibold leading-5 text-ink after:absolute after:inset-0 after:rounded-2xl hover:text-brand focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand"
            to={agentDetailsPath(agent.id)}
          >
            {agent.name}
          </Link>
          <p
            className="mt-1 truncate text-xs leading-4 text-muted"
            title={t("agentId", { id: agent.id })}
          >
            {t("agentId", { id: agent.id })}
          </p>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          {agent.is_pinned && (
            <img
              alt={t("pinned")}
              className="size-4 shrink-0 brightness-0 opacity-60 dark:brightness-100 dark:opacity-100"
              src={pinIcon}
            />
          )}
          {canManage && (
            <AgentMenu
              agent={agent}
              busy={busy}
              canManage={canManage}
              onAction={onAction}
            />
          )}
          <span className="ml-2 hidden sm:inline-flex">
            <SegmentedStatus
              agent={agent}
              busy={busy}
              canManage={canManage}
              onAction={onAction}
            />
          </span>
        </div>
      </div>
      <p className="mt-6 line-clamp-2 text-sm leading-6 text-muted-strong sm:mt-8">
        {agent.description || t("noDescription")}
      </p>
      <div className="mt-5 flex items-end justify-between gap-3 text-xs text-muted sm:mt-8">
        <UpdatedAt value={agent.updated_at} />
        <span className="inline-flex sm:hidden">
          <SegmentedStatus
            agent={agent}
            busy={busy}
            canManage={canManage}
            onAction={onAction}
          />
        </span>
      </div>
    </article>
  );
}

function CreateAgentCard({ onCreate }: { onCreate: () => void }) {
  const { t } = useTranslation("agents");
  return (
    <button
      className="group flex min-h-[270px] min-w-0 cursor-pointer flex-col items-center rounded-2xl border border-dashed border-agent-empty-border bg-surface p-4 text-center transition-[border-color,background-color] hover:border-brand hover:bg-brand-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      onClick={onCreate}
      type="button"
    >
      <span className="grid size-[66px] place-items-center rounded-full bg-brand-soft">
        <img alt="" className="size-[50px] object-contain" src={robot} />
      </span>
      <span className="mt-4 text-sm font-semibold text-ink">
        {t("createCardTitle")}
      </span>
      <span className="mt-1 text-xs leading-4 text-muted">
        {t("createCardDescription")}
      </span>
      <span className="mt-auto inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-xl bg-brand-fill px-3 text-xs font-medium text-on-brand group-hover:bg-brand-hover">
        <img alt="" src={plusIcon} />
        {t("createAgent")}
      </span>
    </button>
  );
}

export function AgentsList({
  agents,
  view,
  canManage,
  onCreate,
  onAction,
  busyAgentId,
}: AgentsListProps) {
  if (view === "grid") {
    return (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] gap-4">
        {canManage && <CreateAgentCard onCreate={onCreate} />}
        {agents.map((agent) => (
          <AgentCard
            agent={agent}
            busy={busyAgentId === agent.id}
            canManage={canManage}
            key={agent.id}
            onAction={onAction}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {agents.map((agent) => (
        <AgentRow
          agent={agent}
          busy={busyAgentId === agent.id}
          canManage={canManage}
          key={agent.id}
          onAction={onAction}
        />
      ))}
    </div>
  );
}
