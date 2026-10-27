import { Plus, RotateCcw, Search, SearchX, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import { useAuth } from "@/features/auth";
import { agentDetailsPath } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/select";

import gridIcon from "./assets/grid.svg";
import listIcon from "./assets/list.svg";
import type { AgentRead } from "./api/agents-api";
import { useAgentStatusToast } from "./hooks/use-agent-status-toast";
import { useCreateAgent } from "./model/use-create-agent";
import { useDeleteAgent } from "./model/use-delete-agent";
import { useListAgents } from "./model/use-list-agents";
import { useUpdateAgentFlags } from "./model/use-update-agent-flags";
import { AgentsList, type AgentListAction } from "./ui/agents-grid";
import { CreateAgentDialog } from "./ui/create-agent-dialog";
import { DeleteAgentDialog } from "./ui/delete-agent-dialog";
import { EmptyAgents } from "./ui/empty-agents";
import { AgentStatusToast } from "./ui/agent-status-toast";

type StatusFilter = "all" | "active" | "stopped";
type ListView = "grid" | "list";
const emptyAgents: AgentRead[] = [];

function sortAgents(agents: AgentRead[]): AgentRead[] {
  return [...agents].sort((first, second) => {
    if (first.is_pinned !== second.is_pinned) {
      return Number(second.is_pinned) - Number(first.is_pinned);
    }
    return (
      second.created_at.localeCompare(first.created_at) ||
      second.id.localeCompare(first.id)
    );
  });
}

export function Component() {
  const { t } = useTranslation("agents");
  const navigate = useNavigate();
  const { workspaceId, workspaces } = useAuth();
  const workspace = workspaceId ?? "";
  const membership = workspaces.find((item) => item.id === workspaceId);
  const canManage =
    membership?.role === "owner" || membership?.role === "admin";
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AgentRead | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [view, setView] = useState<ListView>("grid");
  const { statusToast, setStatusToast } = useAgentStatusToast();
  const agentsQuery = useListAgents(workspace);
  const create = useCreateAgent(workspace);
  const updateFlags = useUpdateAgentFlags(workspace);
  const remove = useDeleteAgent(workspace);
  const agents = agentsQuery.data ?? emptyAgents;
  const activeCount = agents.filter((agent) => agent.is_active).length;
  const filteredAgents = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    return sortAgents(
      agents.filter((agent) => {
        if (filter === "active" && !agent.is_active) return false;
        if (filter === "stopped" && agent.is_active) return false;
        if (!search) return true;
        return [agent.name, agent.description, agent.id].some((value) =>
          value.toLocaleLowerCase().includes(search),
        );
      }),
    );
  }, [agents, filter, query]);

  function setDialogOpen(open: boolean) {
    setCreateOpen(open);
    if (!open) create.reset();
  }

  async function handleCreate(input: { name: string; description: string }) {
    const agent = await create.mutateAsync(input);
    setCreateOpen(false);
    navigate(agentDetailsPath(agent.id));
  }

  function handleAction(action: AgentListAction, agent: AgentRead) {
    if (!canManage) return;
    if (action === "delete") {
      remove.reset();
      setDeleteTarget(agent);
      return;
    }
    void updateFlags
      .mutateAsync(
        action === "pin"
          ? { id: agent.id, is_pinned: !agent.is_pinned }
          : { id: agent.id, is_active: !agent.is_active },
      )
      .then((updated) => {
        if (action === "status") {
          setStatusToast({ active: updated.is_active, name: updated.name });
        }
      })
      .catch(() => {
        // The existing action error remains visible for a retry.
      });
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await remove.mutateAsync(deleteTarget.id);
      setDeleteTarget(null);
    } catch {
      // The dialog keeps the agent and shows the mutation error for a retry.
    }
  }

  function resetFilters() {
    setQuery("");
    setFilter("all");
  }

  return (
    <div className="min-h-full bg-page text-ink">
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <div className="mx-auto flex min-h-20 w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-[26px] font-semibold leading-tight">
              {t("title")}
            </h1>
            {!agentsQuery.isPending && !agentsQuery.isError && (
              <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted">
                <span>{t("totalCount", { count: agents.length })}</span>
                <span>{t("activeCount", { count: activeCount })}</span>
              </p>
            )}
          </div>
          {canManage && (
            <Button
              className="max-sm:w-full"
              onClick={() => setDialogOpen(true)}
              size="sm"
            >
              <Plus aria-hidden="true" className="size-4" />
              {t("createAgent")}
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {agentsQuery.isPending ? (
          <p className="py-12 text-sm text-muted" role="status">
            {t("loading")}
          </p>
        ) : agentsQuery.isError ? (
          <div className="rounded-xl bg-surface px-5 py-8" role="alert">
            <p className="text-sm text-danger">{t("loadError")}</p>
            <Button
              className="mt-4"
              onClick={() => void agentsQuery.refetch()}
              variant="outline"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              {t("retry")}
            </Button>
          </div>
        ) : agents.length === 0 ? (
          <EmptyAgents
            canCreate={canManage}
            onCreate={() => setDialogOpen(true)}
          />
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <label className="relative min-w-0 flex-1 max-sm:basis-full md:max-w-[560px]">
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
                {query && (
                  <button
                    aria-label={t("clearSearch")}
                    className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                    onClick={() => setQuery("")}
                    type="button"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                )}
              </label>

              <Select
                ariaLabel={t("filterLabel")}
                className="ml-auto min-w-36 max-sm:ml-0"
                onValueChange={(value) => setFilter(value as StatusFilter)}
                options={[
                  { value: "all", label: t("allFilter") },
                  { value: "active", label: t("activeFilter") },
                  { value: "stopped", label: t("stoppedFilter") },
                ]}
                value={filter}
              />

              <div className="flex shrink-0 items-center rounded-xl border border-line bg-surface p-1">
                {(["grid", "list"] as const).map((option) => (
                  <button
                    aria-label={t(option === "grid" ? "gridView" : "listView")}
                    aria-pressed={view === option}
                    className={cn(
                      "grid size-8 cursor-pointer place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-brand",
                      view === option ? "bg-brand-soft" : "hover:bg-subtle",
                    )}
                    key={option}
                    onClick={() => setView(option)}
                    type="button"
                  >
                    <img
                      alt=""
                      className="brightness-0 opacity-70 dark:brightness-100 dark:opacity-100"
                      src={option === "grid" ? gridIcon : listIcon}
                    />
                  </button>
                ))}
              </div>
            </div>

            {updateFlags.isError && (
              <p className="mb-4 text-sm text-danger" role="alert">
                {t("actionError")}
              </p>
            )}

            {filteredAgents.length === 0 ? (
              <section className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-10 text-center">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <SearchX aria-hidden="true" className="size-6" />
                </span>
                <h2 className="mt-5 text-lg font-semibold">
                  {t("noResultsTitle")}
                </h2>
                <p className="mt-2 max-w-xs text-sm text-muted">
                  {t("noResultsDescription")}
                </p>
                <Button
                  className="mt-5"
                  onClick={resetFilters}
                  variant="outline"
                >
                  {t("resetFilters")}
                </Button>
              </section>
            ) : (
              <AgentsList
                agents={filteredAgents}
                busyAgentId={
                  updateFlags.isPending ? updateFlags.variables?.id : undefined
                }
                canManage={canManage}
                onAction={handleAction}
                onCreate={() => setDialogOpen(true)}
                view={view}
              />
            )}
          </>
        )}
      </main>

      {canManage && (
        <CreateAgentDialog
          error={create.isError ? t("createDialog.submitError") : null}
          onOpenChange={setDialogOpen}
          onSubmit={handleCreate}
          open={createOpen}
          pending={create.isPending}
        />
      )}
      {deleteTarget && (
        <DeleteAgentDialog
          agent={deleteTarget}
          busy={remove.isPending}
          error={remove.isError}
          onClose={() => {
            setDeleteTarget(null);
            remove.reset();
          }}
          onConfirm={() => void confirmDelete()}
        />
      )}
      {statusToast && (
        <AgentStatusToast
          active={statusToast.active}
          name={statusToast.name}
          onDismiss={() => setStatusToast(null)}
        />
      )}
    </div>
  );
}
