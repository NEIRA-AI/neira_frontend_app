import { isAxiosError } from "axios";
import { ChevronLeft, RotateCcw } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, useNavigate, useParams } from "react-router";

import { useAuth } from "@/features/auth";
import {
  AGENT_SECTIONS,
  agentSectionPath,
  isAgentSection,
  ROUTES,
  type AgentSection,
} from "@/shared/config/routes";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import type { AgentRead } from "./api/agents-api";
import { useAgentStatusToast } from "./hooks/use-agent-status-toast";
import { useAgent } from "./model/use-agent";
import { useUpdateAgentFlags } from "./model/use-update-agent-flags";
import { AgentChatPanel } from "./ui/agent-chat-panel";
import { AgentPromptEditor } from "./ui/agent-prompt-editor";
import { AgentModelToolbar } from "./ui/agent-model-toolbar";
import { AgentStatusToast } from "./ui/agent-status-toast";
import { AgentVariablesPanel } from "./ui/agent-variables-panel";
import { AgentToolsPanel } from "./ui/agent-tools-panel";
import { AgentConnectionsPanel } from "./ui/agent-connections-panel";
import { AgentRepliesPanel } from "./ui/agent-replies-panel";
import { AgentPublishButton } from "./ui/agent-publish-button";
import { AgentReplySettingsPanel } from "./ui/agent-reply-settings-panel";
import { AgentWorkingHoursPanel } from "./ui/agent-working-hours-panel";
import { AgentDetailsForm } from "./ui/agent-details-form";

function AgentDetail({
  agent,
  workspaceId,
  canManage,
  onReload,
  section,
}: {
  agent: AgentRead;
  workspaceId: string;
  canManage: boolean;
  onReload: () => Promise<void>;
  section: AgentSection;
}) {
  const { t } = useTranslation("agents");
  const { t: liveT } = useTranslation("agentsLive");
  const updateFlags = useUpdateAgentFlags(workspaceId);
  const navigate = useNavigate();
  const { statusToast, setStatusToast } = useAgentStatusToast();
  const activeTabRef = useRef<HTMLAnchorElement>(null);
  useLayoutEffect(() => {
    activeTabRef.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [section]);

  async function handleStatusChange(active: boolean) {
    if (agent.is_active === active) return;
    try {
      const updated = await updateFlags.mutateAsync({
        id: agent.id,
        is_active: active,
      });
      setStatusToast({ active: updated.is_active, name: updated.name });
    } catch {
      // The existing action error remains visible for a retry.
    }
  }

  return (
    <div className="min-h-full bg-page text-ink lg:flex lg:h-[calc(100dvh-var(--impersonation-banner-height,0px))] lg:min-h-0 lg:overflow-hidden">
      <div className="min-w-0 flex-1 lg:flex lg:min-h-0 lg:flex-col">
        <div className="sticky top-16 z-20 bg-page lg:static lg:shrink-0">
          <header className="border-b border-line lg:h-20">
            <div className="flex min-h-20 min-w-0 flex-wrap items-center gap-3 px-4 py-4 sm:px-6 lg:h-20 lg:flex-nowrap lg:px-10">
              <Button
                asChild
                aria-label={t("detail.back")}
                className="size-9 shrink-0 rounded-lg p-0"
                variant="ghost"
              >
                <Link to={ROUTES.AGENTS}>
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </Link>
              </Button>
              <div className="flex min-w-0 max-w-full items-center gap-3">
                <h1 className="min-w-0 truncate text-xl font-semibold sm:text-2xl">
                  {agent.name}
                </h1>
                <Badge
                  className="h-6 shrink-0 px-2.5 py-0"
                  tone={agent.is_active ? "success" : "warning"}
                >
                  {t(agent.is_active ? "active" : "stopped")}
                </Badge>
              </div>
              {canManage && (
                <div
                  aria-label={t("agentStatus", { name: agent.name })}
                  className="ml-auto inline-grid h-9 w-[132px] shrink-0 grid-cols-2 rounded-lg border border-line bg-surface p-0.5"
                  role="group"
                >
                  {([false, true] as const).map((active) => (
                    <button
                      aria-pressed={agent.is_active === active}
                      className={`cursor-pointer rounded-md text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 ${agent.is_active === active ? (active ? "bg-success-soft text-success-ink" : "bg-subtle text-ink") : "text-muted hover:text-ink"}`}
                      disabled={updateFlags.isPending}
                      key={String(active)}
                      onClick={() => void handleStatusChange(active)}
                      type="button"
                    >
                      {t(active ? "onShort" : "offShort")}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </header>
          <div className="shrink-0 px-4 py-3 sm:px-6 lg:pl-10 lg:pr-8">
            {updateFlags.isError && (
              <p className="mb-4 text-sm text-danger" role="alert">
                {t("actionError")}
              </p>
            )}
            <nav
              aria-label={t("detail.tabs")}
              className="flex gap-1 overflow-x-auto"
            >
              {AGENT_SECTIONS.filter(
                (item) => canManage || item !== "statistics",
              ).map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    `inline-flex min-h-10 shrink-0 items-center rounded-xl px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand sm:px-4 ${isActive ? "bg-brand-soft text-brand" : "text-muted hover:bg-subtle hover:text-ink"}`
                  }
                  end
                  id={`agent-${item}-tab`}
                  key={item}
                  ref={item === section ? activeTabRef : undefined}
                  to={agentSectionPath(agent.id, item)}
                >
                  {item === "connections"
                    ? liveT("connectionTab")
                    : item === "statistics"
                      ? liveT("statisticsTab")
                      : t(
                          item === "prompt"
                            ? "detail.promptTab"
                            : "detail.settingsTab",
                        )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="min-w-0 px-4 pb-12 sm:px-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:pl-10 lg:pr-8">
          <div
            hidden={section !== "prompt"}
            aria-labelledby="agent-prompt-tab"
            className="space-y-4"
            id="agent-prompt-panel"
            role="group"
          >
            <AgentPromptEditor
              agentId={agent.id}
              canManage={canManage}
              toolbar={(version, dirty) => (
                <AgentModelToolbar
                  agent={agent}
                  canManage={canManage}
                  workspaceId={workspaceId}
                  publicationAction={
                    canManage && (
                      <AgentPublishButton
                        agent={agent}
                        workspaceId={workspaceId}
                        version={version}
                        dirty={dirty}
                      />
                    )
                  }
                />
              )}
              workspaceId={workspaceId}
            />
            <AgentToolsPanel
              agentId={agent.id}
              canManage={canManage}
              workspaceId={workspaceId}
            />
            <AgentVariablesPanel
              agentId={agent.id}
              canManage={canManage}
              workspaceId={workspaceId}
            />
          </div>
          <div
            aria-labelledby="agent-settings-tab"
            className="space-y-4"
            hidden={section !== "settings"}
            id="agent-settings-panel"
            role="group"
          >
            <AgentDetailsForm
              agent={agent}
              workspaceId={workspaceId}
              canManage={canManage}
              onReload={onReload}
            />
            {section === "settings" && (
              <div className="divide-y divide-line rounded-2xl border border-line bg-surface px-4 sm:px-6">
                <AgentReplySettingsPanel
                  agentId={agent.id}
                  workspaceId={workspaceId}
                  canManage={canManage}
                />
                <AgentWorkingHoursPanel
                  agentId={agent.id}
                  workspaceId={workspaceId}
                  canManage={canManage}
                />
              </div>
            )}
          </div>
          {section === "connections" && (
            <div
              aria-labelledby="agent-connections-tab"
              id="agent-connections-panel"
              role="group"
            >
              <AgentConnectionsPanel
                agent={agent}
                workspaceId={workspaceId}
                canManage={canManage}
                onOpenPrompt={() =>
                  navigate(agentSectionPath(agent.id, "prompt"))
                }
              />
            </div>
          )}
          {section === "statistics" && (
            <div
              aria-label={liveT("statisticsTab")}
              id="agent-statistics-panel"
              role="group"
            >
              {canManage ? (
                <AgentRepliesPanel
                  agentId={agent.id}
                  workspaceId={workspaceId}
                />
              ) : (
                <p className="py-5 text-sm text-muted-strong" role="status">
                  {liveT("statisticsRestricted")}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
      <AgentChatPanel
        agentId={agent.id}
        agentName={agent.name}
        defaultModel={{
          modelId: agent.model_id,
          label: agent.model_label,
          provider: agent.model_provider,
          parameters: agent.model_parameters,
        }}
        canManage={canManage}
        workspaceId={workspaceId}
      />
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

export function Component() {
  const { t } = useTranslation("agents");
  const { workspaceId, workspaces } = useAuth();
  const membership = workspaces.find((item) => item.id === workspaceId);
  const canManage =
    membership?.role === "owner" || membership?.role === "admin";
  const { agentId, agentSection } = useParams<"agentId" | "agentSection">();
  const agentQuery = useAgent(workspaceId ?? "", agentId ?? "");

  if (!agentId || !isAgentSection(agentSection)) {
    return <p className="p-8 text-sm text-muted">{t("detail.notFound")}</p>;
  }

  if (agentQuery.isPending) {
    return (
      <p className="p-8 text-sm text-muted" role="status">
        {t("loading")}
      </p>
    );
  }

  if (agentQuery.isError) {
    if (
      isAxiosError(agentQuery.error) &&
      [404, 422].includes(agentQuery.error.response?.status ?? 0)
    ) {
      return (
        <div className="p-8" role="alert">
          <p className="text-sm text-muted">{t("detail.notFound")}</p>
          <Button asChild className="mt-4" variant="outline">
            <Link to={ROUTES.AGENTS}>{t("detail.back")}</Link>
          </Button>
        </div>
      );
    }
    return (
      <div className="p-8" role="alert">
        <p className="text-sm text-danger">{t("detail.loadError")}</p>
        <Button
          className="mt-4"
          onClick={() => void agentQuery.refetch()}
          variant="outline"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {t("retry")}
        </Button>
      </div>
    );
  }

  return (
    <AgentDetail
      agent={agentQuery.data}
      section={agentSection}
      onReload={async () => {
        const result = await agentQuery.refetch();
        if (!result.isSuccess) throw result.error;
      }}
      canManage={canManage}
      key={`${workspaceId}:${agentQuery.data.id}`}
      workspaceId={workspaceId ?? ""}
    />
  );
}
