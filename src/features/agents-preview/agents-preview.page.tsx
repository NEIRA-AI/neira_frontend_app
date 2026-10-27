import * as Dialog from "@radix-ui/react-dialog";
import { Check, Search, SearchX, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { ROUTES } from "@/shared/config/routes";
import robot from "@/shared/assets/agent-robot.png";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

import facebookIcon from "./assets/facebook.svg";
import gridIcon from "./assets/grid.svg";
import instagramIcon from "./assets/instagram.svg";
import listIcon from "./assets/list.svg";
import plusIcon from "./assets/plus.svg";
import telegramIcon from "./assets/telegram.svg";
import type { PreviewAgent } from "./model/preview-store";
import { useAgentsPreviewStore } from "./model/preview-store";
import { AgentsList, type AgentListAction } from "./ui/agents-list";

type StatusFilter = "all" | "active" | "stopped";
type DeleteTarget =
  { type: "one"; agent: PreviewAgent } | { type: "many" } | null;

function EmptyAgents({ onRestore }: { onRestore: () => void }) {
  const { t } = useTranslation("agentsPreview");
  const benefits = [
    "emptyBenefitOne",
    "emptyBenefitTwo",
    "emptyBenefitThree",
  ] as const;
  const templates = [
    { name: "templateInstagram", value: "instagram", icon: instagramIcon },
    { name: "templateFacebook", value: "facebook", icon: facebookIcon },
    { name: "templateTelegram", value: "telegram", icon: telegramIcon },
  ] as const;

  return (
    <div className="mx-auto max-w-[852px]">
      <section className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-brand bg-surface px-4 py-6 text-center shadow-sm">
        <span className="grid size-[70px] shrink-0 place-items-center rounded-full bg-brand-soft">
          <img alt="" className="size-[56px] object-contain" src={robot} />
        </span>
        <h2 className="mt-3 text-xl font-semibold leading-6 text-ink">
          {t("emptyTitle")}
        </h2>
        <p className="mx-auto mt-2 max-w-[450px] text-sm leading-5 text-muted">
          {t("emptyDescription")}
        </p>
        <ul className="mx-auto mt-4 grid max-w-sm gap-2 text-left">
          {benefits.map((benefit) => (
            <li
              className="flex items-center gap-2 text-sm leading-5 text-muted-strong"
              key={benefit}
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success-soft text-success-ink">
                <Check aria-hidden="true" className="size-3" />
              </span>
              {t(benefit)}
            </li>
          ))}
        </ul>
        <Button asChild className="mt-5 min-h-12">
          <Link to={ROUTES.AGENTS_PREVIEW_NEW}>
            <img alt="" src={plusIcon} />
            {t("createAgent")}
          </Link>
        </Button>
      </section>

      <section aria-label={t("emptyTemplates")} className="mt-6">
        <h3 className="text-sm font-semibold text-ink">
          {t("emptyTemplates")}
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {templates.map(({ name, value, icon }) => (
            <Link
              className="flex min-h-[76px] items-center gap-3 rounded-xl border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-brand-20 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              key={value}
              to={`${ROUTES.AGENTS_PREVIEW_NEW}?template=${value}`}
            >
              <img alt="" src={icon} />
              {t(name)}
            </Link>
          ))}
        </div>
        <button
          className="mt-5 text-xs text-muted underline-offset-2 hover:text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand"
          onClick={onRestore}
          type="button"
        >
          {t("restoreDemo")}
        </button>
      </section>
    </div>
  );
}

function NoResults({ onReset }: { onReset: () => void }) {
  const { t } = useTranslation("agentsPreview");
  return (
    <section className="mx-auto flex min-h-72 w-full max-w-[852px] flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-10 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
        <SearchX aria-hidden="true" className="size-6" />
      </span>
      <h2 className="mt-5 text-lg font-semibold text-ink">
        {t("noResultsTitle")}
      </h2>
      <p className="mt-2 max-w-xs text-sm text-muted">
        {t("noResultsDescription")}
      </p>
      <Button className="mt-5" onClick={onReset} variant="outline">
        {t("resetFilters")}
      </Button>
    </section>
  );
}

function DeleteDialog({
  target,
  selectedCount,
  onClose,
  onConfirm,
}: {
  target: Exclude<DeleteTarget, null>;
  selectedCount: number;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  return (
    <Dialog.Root onOpenChange={(open) => !open && onClose()} open>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(420px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl focus:outline-none">
          <Dialog.Title className="text-lg font-semibold">
            {t(target.type === "one" ? "deleteTitle" : "deleteManyTitle")}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-6 text-muted">
            {target.type === "one"
              ? t("deleteDescription", { name: target.agent.name })
              : t("deleteManyDescription", { count: selectedCount })}
          </Dialog.Description>
          <div className="mt-6 flex justify-end gap-2">
            <Button onClick={onClose} variant="outline">
              {t("cancel")}
            </Button>
            <Button onClick={onConfirm} variant="danger">
              {t("confirmDelete")}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function AgentsPreviewPage() {
  const { t } = useTranslation("agentsPreview");
  const {
    agents,
    duplicateAgent,
    deleteAgent,
    deleteAgents,
    setAgentActive,
    toggleAgentPinned,
    resetAgents,
  } = useAgentsPreviewStore();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeCount = agents.filter((agent) => agent.active).length;
  const filteredAgents = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    return agents
      .filter((agent) => {
        if (filter === "active" && !agent.active) return false;
        if (filter === "stopped" && agent.active) return false;
        if (!search) return true;
        return [agent.name, agent.role, agent.description, agent.id].some(
          (field) => field.toLocaleLowerCase().includes(search),
        );
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [agents, filter, query]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function resetFilters() {
    setQuery("");
    setFilter("all");
  }

  function toggleSelection(id: string) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function endSelection() {
    setSelectionMode(false);
    setSelectedIds(new Set());
  }

  function handleAction(action: AgentListAction, agent: PreviewAgent) {
    if (action === "duplicate") {
      duplicateAgent(agent.id);
      setToast(t("toastDuplicated"));
    } else if (action === "delete") {
      setDeleteTarget({ type: "one", agent });
    } else if (action === "pin") {
      toggleAgentPinned(agent.id);
      setToast(t(agent.pinned ? "toastUnpinned" : "toastPinned"));
    } else if (action === "status") {
      setAgentActive(agent.id, !agent.active);
      setToast(t(agent.active ? "toastStopped" : "toastActivated"));
    }
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    if (deleteTarget.type === "one") {
      deleteAgent(deleteTarget.agent.id);
      setToast(t("toastDeleted"));
    } else {
      deleteAgents([...selectedIds]);
      endSelection();
      setToast(t("toastManyDeleted"));
    }
    setDeleteTarget(null);
  }

  const filters = [
    { id: "all", label: t("all"), count: agents.length },
    { id: "active", label: t("activeFilter"), count: activeCount },
    {
      id: "stopped",
      label: t("stoppedFilter"),
      count: agents.length - activeCount,
    },
  ] as const;

  return (
    <div className="min-h-full bg-page text-ink">
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <div className="mx-auto flex min-h-20 w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[26px] font-semibold leading-tight">
                {t("title")}
              </h1>
              <span
                className="rounded-full border border-brand-20 bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand"
                title={t("previewNotice")}
              >
                {t("previewLabel")}
              </span>
            </div>
            <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted">
              <span>{t("totalCount", { count: agents.length })}</span>
              <span>{t("activeCount", { count: activeCount })}</span>
            </p>
          </div>
          <Button asChild size="sm">
            <Link to={ROUTES.AGENTS_PREVIEW_NEW}>
              <img alt="" src={plusIcon} />
              {t("createAgent")}
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {agents.length > 0 && (
          <div className="mb-5 space-y-4">
            <div className="flex items-center gap-2">
              <label className="relative min-w-0 flex-1 md:max-w-[560px]">
                <span className="sr-only">{t("searchPlaceholder")}</span>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
                />
                <input
                  className="h-10 w-full rounded-xl border border-line bg-surface pr-10 pl-10 text-sm text-ink outline-none placeholder:text-muted focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/15"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("searchPlaceholder")}
                  type="search"
                  value={query}
                />
              </label>
              {query && (
                <button
                  aria-label={t("clearSearch")}
                  className="-ml-10 mr-1 grid size-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-subtle"
                  onClick={() => setQuery("")}
                  type="button"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              )}
              <div className="ml-auto flex shrink-0 items-center rounded-xl border border-line bg-surface p-1">
                <button
                  aria-label={t("gridView")}
                  aria-pressed={view === "grid"}
                  className={cn(
                    "grid size-8 place-items-center rounded-lg",
                    view === "grid" ? "bg-brand-soft" : "hover:bg-subtle",
                  )}
                  onClick={() => setView("grid")}
                  type="button"
                >
                  <img
                    alt=""
                    className="brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
                    src={gridIcon}
                  />
                </button>
                <button
                  aria-label={t("listView")}
                  aria-pressed={view === "list"}
                  className={cn(
                    "grid size-8 place-items-center rounded-lg",
                    view === "list" ? "bg-brand-soft" : "hover:bg-subtle",
                  )}
                  onClick={() => setView("list")}
                  type="button"
                >
                  <img
                    alt=""
                    className="brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
                    src={listIcon}
                  />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                aria-label={t("filters")}
                className="flex flex-wrap items-center gap-1 rounded-xl bg-subtle p-1"
                role="group"
              >
                {filters.map(({ id, label, count }) => (
                  <button
                    aria-pressed={filter === id}
                    className={cn(
                      "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand",
                      filter === id
                        ? "bg-surface text-ink shadow-sm"
                        : "text-muted hover:text-ink",
                    )}
                    key={id}
                    onClick={() => setFilter(id)}
                    type="button"
                  >
                    {label} <span className="ml-1 text-muted">{count}</span>
                  </button>
                ))}
              </div>
              <button
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                onClick={() => {
                  if (selectionMode) endSelection();
                  else setSelectionMode(true);
                }}
                type="button"
              >
                {t(selectionMode ? "cancelSelection" : "selectAgents")}
              </button>
            </div>

            {selectionMode && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-20 bg-brand-soft px-3 py-2">
                <span className="text-xs font-medium text-brand-strong">
                  {t("selectedCount", { count: selectedIds.size })}
                </span>
                <Button
                  disabled={selectedIds.size === 0}
                  onClick={() => setDeleteTarget({ type: "many" })}
                  size="sm"
                  variant="danger"
                >
                  {t("deleteSelected")}
                </Button>
              </div>
            )}
          </div>
        )}

        {agents.length === 0 ? (
          <EmptyAgents onRestore={resetAgents} />
        ) : filteredAgents.length === 0 ? (
          <NoResults onReset={resetFilters} />
        ) : (
          <AgentsList
            agents={filteredAgents}
            onAction={handleAction}
            onSelect={toggleSelection}
            selectedIds={selectedIds}
            selectionMode={selectionMode}
            view={view}
          />
        )}
      </main>

      {deleteTarget && (
        <DeleteDialog
          onClose={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
          selectedCount={selectedIds.size}
          target={deleteTarget}
        />
      )}

      {toast && (
        <div
          className="fixed right-4 bottom-5 z-50 flex min-h-11 max-w-[calc(100vw-32px)] items-center gap-3 rounded-xl border border-success/20 bg-success-soft px-4 py-2 text-sm font-medium text-success-ink shadow-lg"
          role="status"
        >
          <Check aria-hidden="true" className="size-4" />
          {toast}
          <button
            aria-label={t("dismissToast")}
            className="ml-2 grid size-6 place-items-center rounded-md hover:bg-success/10 focus-visible:outline-2 focus-visible:outline-success"
            onClick={() => setToast(null)}
            type="button"
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export const Component = AgentsPreviewPage;
