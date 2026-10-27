import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import robot from "@/shared/assets/agent-robot.png";
import { agentPreviewDetailsPath, ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";

import deleteIcon from "../assets/delete.svg";
import duplicateIcon from "../assets/duplicate.svg";
import editIcon from "../assets/edit.svg";
import facebookIcon from "../assets/facebook.svg";
import instagramIcon from "../assets/instagram.svg";
import pinIcon from "../assets/pin.svg";
import playIcon from "../assets/play.svg";
import plusIcon from "../assets/plus.svg";
import stopIcon from "../assets/stop.svg";
import telegramIcon from "../assets/telegram.svg";
import warningIcon from "../assets/warning.svg";
import type { PreviewAgent } from "../model/preview-store";

export type AgentListAction =
  "edit" | "duplicate" | "delete" | "pin" | "status";

const avatarColors: Record<PreviewAgent["avatar"], string> = {
  violet: "bg-brand-soft text-brand",
  mint: "bg-success-soft text-success-ink",
  amber: "bg-warning-soft text-warning-ink",
  blue: "bg-info-soft text-info",
};

function formatUpdatedAt(value: string, language: string) {
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return "";
  const days = Math.max(0, Math.round((Date.now() - timestamp) / 86_400_000));
  return new Intl.RelativeTimeFormat(language, { numeric: "auto" }).format(
    -days,
    "day",
  );
}

function AgentAvatar({
  agent,
  large = false,
}: {
  agent: PreviewAgent;
  large?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full text-sm font-semibold",
        large ? "size-9" : "size-10",
        avatarColors[agent.avatar] || avatarColors.violet,
      )}
    >
      {agent.avatarLetter || agent.name.charAt(0).toLocaleUpperCase()}
    </span>
  );
}

function ChannelIcons({ channels }: { channels: string[] }) {
  const { t } = useTranslation("agentsPreview");
  if (!channels.length) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-muted">
        <img
          alt=""
          className="brightness-0 opacity-60 dark:brightness-100 dark:opacity-100"
          src={warningIcon}
        />
        {t("noChannels")}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      {channels.map((channel) => {
        const icon =
          channel === "Instagram"
            ? instagramIcon
            : channel === "Facebook"
              ? facebookIcon
              : telegramIcon;
        return <img alt={channel} key={channel} src={icon} title={channel} />;
      })}
    </span>
  );
}

function StatusSwitch({
  agent,
  onToggle,
}: {
  agent: PreviewAgent;
  onToggle: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  return (
    <button
      aria-checked={agent.active}
      aria-label={t("agentStatus", { name: agent.name })}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        agent.active ? "bg-success" : "bg-ink-20",
      )}
      onClick={onToggle}
      role="switch"
      type="button"
    >
      <span
        className={cn(
          "size-4 rounded-full bg-on-brand shadow-sm transition-transform",
          agent.active ? "translate-x-5" : "translate-x-1",
        )}
      />
    </button>
  );
}

function SegmentedStatus({
  agent,
  onToggle,
}: {
  agent: PreviewAgent;
  onToggle: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  return (
    <div
      aria-label={t("agentStatus", { name: agent.name })}
      className="inline-grid h-7 w-[114px] shrink-0 grid-cols-2 rounded-lg bg-subtle p-0.5"
      role="group"
    >
      {([false, true] as const).map((active) => (
        <button
          aria-pressed={agent.active === active}
          className={cn(
            "rounded-md text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand",
            agent.active === active
              ? "bg-surface text-ink shadow-sm"
              : "text-muted hover:text-ink",
          )}
          key={String(active)}
          onClick={() => agent.active !== active && onToggle()}
          type="button"
        >
          {t(active ? "onShort" : "offShort")}
        </button>
      ))}
    </div>
  );
}

function AgentMenu({
  agent,
  onAction,
}: {
  agent: PreviewAgent;
  onAction: (action: AgentListAction, agent: PreviewAgent) => void;
}) {
  const { t } = useTranslation("agentsPreview");
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          aria-label={t("actions", { name: agent.name })}
          className="grid size-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          type="button"
        >
          <MoreHorizontal aria-hidden="true" className="size-5" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          className="z-50 min-w-48 rounded-xl border border-line bg-surface p-1 text-sm text-ink shadow-xl"
          sideOffset={6}
        >
          <DropdownMenu.Item asChild>
            <Link
              className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 outline-none data-highlighted:bg-brand-soft"
              to={agentPreviewDetailsPath(agent.id)}
            >
              <img
                alt=""
                className="size-4 brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
                src={editIcon}
              />
              {t("edit")}
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 outline-none data-highlighted:bg-brand-soft"
            onSelect={() => onAction("duplicate", agent)}
          >
            <img
              alt=""
              className="size-4 brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
              src={duplicateIcon}
            />
            {t("duplicate")}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 outline-none data-highlighted:bg-brand-soft"
            onSelect={() => onAction("pin", agent)}
          >
            <img
              alt=""
              className="size-4 brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
              src={pinIcon}
            />
            {t(agent.pinned ? "unpin" : "pin")}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 outline-none data-highlighted:bg-brand-soft"
            onSelect={() => onAction("status", agent)}
          >
            <img
              alt=""
              className="size-4 brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
              src={agent.active ? stopIcon : playIcon}
            />
            {t(agent.active ? "stop" : "activate")}
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="my-1 h-px bg-line" />
          <DropdownMenu.Item
            className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-danger outline-none data-highlighted:bg-danger-soft"
            onSelect={() => onAction("delete", agent)}
          >
            <img
              alt=""
              className="size-4 brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
              src={deleteIcon}
            />
            {t("delete")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function AgentSelection({
  agent,
  checked,
  onChange,
}: {
  agent: PreviewAgent;
  checked: boolean;
  onChange: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  return (
    <input
      aria-label={t("selectAgent", { name: agent.name })}
      checked={checked}
      className="size-4 shrink-0 accent-brand"
      onChange={onChange}
      type="checkbox"
    />
  );
}

function AgentCard({
  agent,
  selectionMode,
  selected,
  onSelect,
  onAction,
}: {
  agent: PreviewAgent;
  selectionMode: boolean;
  selected: boolean;
  onSelect: () => void;
  onAction: (action: AgentListAction, agent: PreviewAgent) => void;
}) {
  const { t, i18n } = useTranslation("agentsPreview");
  const updated = formatUpdatedAt(agent.updatedAt, i18n.language);
  return (
    <article
      className={cn(
        "flex min-h-[270px] flex-col rounded-2xl border bg-surface p-[14px] shadow-sm transition-[border-color,box-shadow] hover:shadow-md",
        selected ? "border-brand" : "border-line hover:border-brand-20",
      )}
    >
      <div className="flex items-start gap-2.5">
        <AgentAvatar agent={agent} large />
        <div className="min-w-0 flex-1">
          <Link
            aria-label={t("openAgent", { name: agent.name })}
            className="block truncate rounded-sm text-sm font-semibold leading-[18px] text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
            to={agentPreviewDetailsPath(agent.id)}
          >
            {agent.name}
          </Link>
          <span
            className={cn(
              "mt-1 inline-flex items-center gap-1.5 text-[11px] leading-3",
              agent.active ? "text-success-ink" : "text-muted",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                agent.active ? "bg-success" : "bg-ink-40",
              )}
            />
            {t(agent.active ? "active" : "stopped")}
          </span>
        </div>
        {selectionMode ? (
          <AgentSelection
            agent={agent}
            checked={selected}
            onChange={onSelect}
          />
        ) : (
          <div className="flex items-center gap-0.5">
            {agent.pinned && (
              <img
                alt={t("pinned")}
                className="size-4 brightness-0 dark:brightness-100"
                src={pinIcon}
              />
            )}
            <AgentMenu agent={agent} onAction={onAction} />
          </div>
        )}
      </div>

      <div className="mt-[18px] space-y-2 text-xs leading-4">
        <p className="truncate text-muted-strong">
          <span className="text-muted">{t("role")}: </span>
          {agent.role}
        </p>
        <div className="flex min-h-[30px] items-center gap-2">
          <span className="shrink-0 text-muted">{t("channels")}:</span>
          <ChannelIcons channels={agent.channels} />
        </div>
      </div>

      <div className="mt-auto border-t border-line pt-3 text-[11px] leading-4 text-muted">
        <p className="truncate">{t("agentId", { id: agent.id })}</p>
        <p className="mt-0.5 truncate">
          {t("updatedAgo", { relative: updated })}
        </p>
      </div>
      <div className="mt-3 flex justify-end">
        <SegmentedStatus
          agent={agent}
          onToggle={() => onAction("status", agent)}
        />
      </div>
    </article>
  );
}

function AgentRow({
  agent,
  selectionMode,
  selected,
  onSelect,
  onAction,
}: {
  agent: PreviewAgent;
  selectionMode: boolean;
  selected: boolean;
  onSelect: () => void;
  onAction: (action: AgentListAction, agent: PreviewAgent) => void;
}) {
  const { t, i18n } = useTranslation("agentsPreview");
  const updated = formatUpdatedAt(agent.updatedAt, i18n.language);

  return (
    <article
      className={cn(
        "flex min-h-[108px] items-start gap-3 rounded-2xl border bg-surface px-4 py-3 shadow-sm transition-[border-color,box-shadow] hover:shadow-md",
        selected ? "border-brand" : "border-line hover:border-brand-20",
      )}
    >
      {selectionMode && (
        <AgentSelection agent={agent} checked={selected} onChange={onSelect} />
      )}
      <AgentAvatar agent={agent} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <Link
            aria-label={t("openAgent", { name: agent.name })}
            className="block min-w-0 truncate rounded-sm text-sm font-semibold text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
            to={agentPreviewDetailsPath(agent.id)}
          >
            {agent.name}
          </Link>
          {agent.pinned && (
            <img
              alt={t("pinned")}
              className="size-4 shrink-0 brightness-0 dark:brightness-100"
              src={pinIcon}
            />
          )}
        </div>
        <p className="mt-1 truncate text-xs text-muted-strong">
          {agent.description || agent.role}
        </p>
        <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
          <span className="max-w-full truncate">
            {t("role")}: {agent.role}
          </span>
          <ChannelIcons channels={agent.channels} />
          <span className="max-w-full truncate">
            {t("updatedAgo", { relative: updated })}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <StatusSwitch
          agent={agent}
          onToggle={() => onAction("status", agent)}
        />
        {!selectionMode && <AgentMenu agent={agent} onAction={onAction} />}
      </div>
    </article>
  );
}

function CreateAgentCard() {
  const { t } = useTranslation("agentsPreview");
  return (
    <Link
      className="group flex min-h-[270px] flex-col items-center rounded-2xl border border-dashed border-brand-20 bg-surface p-4 text-center transition-[border-color,background-color] hover:border-brand hover:bg-brand-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      to={ROUTES.AGENTS_PREVIEW_NEW}
    >
      <span className="grid size-[66px] place-items-center rounded-full bg-brand-soft">
        <img
          alt=""
          className="size-[50px] object-contain transition-transform group-hover:-translate-y-1"
          src={robot}
        />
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
    </Link>
  );
}

export function AgentsList({
  agents,
  view,
  selectionMode,
  selectedIds,
  onSelect,
  onAction,
}: {
  agents: PreviewAgent[];
  view: "grid" | "list";
  selectionMode: boolean;
  selectedIds: ReadonlySet<string>;
  onSelect: (id: string) => void;
  onAction: (action: AgentListAction, agent: PreviewAgent) => void;
}) {
  if (view === "grid") {
    return (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
        {!selectionMode && <CreateAgentCard />}
        {agents.map((agent) => (
          <AgentCard
            agent={agent}
            key={agent.id}
            onAction={onAction}
            onSelect={() => onSelect(agent.id)}
            selected={selectedIds.has(agent.id)}
            selectionMode={selectionMode}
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
          key={agent.id}
          onAction={onAction}
          onSelect={() => onSelect(agent.id)}
          selected={selectedIds.has(agent.id)}
          selectionMode={selectionMode}
        />
      ))}
    </div>
  );
}
