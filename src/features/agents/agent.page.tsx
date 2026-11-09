import { isAxiosError } from "axios";
import { ChevronLeft, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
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
import { AgentPublishButton } from "./ui/agent-publish-button";
import { AgentReplySettingsPanel } from "./ui/agent-reply-settings-panel";
import { AgentDetailsForm } from "./ui/agent-details-form";

type AgentTab = "prompt" | "settings" | "connections";
const agentTabs: AgentTab[] = ["prompt", "settings", "connections"];

function AgentDetail({
  agent,
  workspaceId,
  canManage,
  onReload,
}: {
  agent: AgentRead;
  workspaceId: string;
  canManage: boolean;
  onReload: () => Promise<void>;
}) {
  const { t } = useTranslation("agents");
  const { t: liveT } = useTranslation("agentsLive");
  const updateFlags = useUpdateAgentFlags(workspaceId);
  const [tab, setTab] = useState<AgentTab>("prompt");
  const tabButtons = useRef<
    Partial<Record<AgentTab, HTMLButtonElement | null>>
  >({});
  const { statusToast, setStatusToast } = useAgentStatusToast();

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
            <div
              aria-label={t("detail.tabs")}
              className="flex gap-1 overflow-x-auto"
              role="tablist"
            >
              {agentTabs.map((item, index) => (
                <button
                  aria-controls={`agent-${item}-panel`}
                  aria-selected={tab === item}
                  className={`min-h-10 shrink-0 cursor-pointer rounded-xl px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand sm:px-4 ${tab === item ? "bg-brand-soft text-brand" : "text-muted hover:bg-subtle hover:text-ink"}`}
                  id={`agent-${item}-tab`}
                  key={item}
                  onClick={() => setTab(item)}
                  onKeyDown={(event) => {
                    let nextIndex: number;
                    if (event.key === "ArrowRight")
                      nextIndex = (index + 1) % agentTabs.length;
                    else if (event.key === "ArrowLeft")
                      nextIndex =
                        (index + agentTabs.length - 1) % agentTabs.length;
                    else if (event.key === "Home") nextIndex = 0;
                    else if (event.key === "End")
                      nextIndex = agentTabs.length - 1;
                    else return;
                    event.preventDefault();
                    const next = agentTabs[nextIndex];
                    if (next) {
                      setTab(next);
                      tabButtons.current[next]?.focus();
                    }
                  }}
                  ref={(node) => {
                    tabButtons.current[item] = node;
                  }}
                  role="tab"
                  tabIndex={tab === item ? 0 : -1}
                  type="button"
                >
                  {item === "connections"
                    ? liveT("connectionTab")
                    : t(
                        item === "prompt"
                          ? "detail.promptTab"
                          : "detail.settingsTab",
                      )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0 px-4 pb-12 sm:px-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:pl-10 lg:pr-8">
          <div
            hidden={tab !== "prompt"}
            aria-labelledby="agent-prompt-tab"
            className="space-y-4"
            id="agent-prompt-panel"
            role="tabpanel"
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
            hidden={tab !== "settings"}
            id="agent-settings-panel"
            role="tabpanel"
          >
            <AgentDetailsForm
              agent={agent}
              workspaceId={workspaceId}
              canManage={canManage}
              onReload={onReload}
            />
            {tab === "settings" && (
              <AgentReplySettingsPanel
                agentId={agent.id}
                workspaceId={workspaceId}
                canManage={canManage}
              />
            )}
          </div>
          {tab === "connections" && (
            <div
              aria-labelledby="agent-connections-tab"
              id="agent-connections-panel"
              role="tabpanel"
            >
              <AgentConnectionsPanel
                agent={agent}
                workspaceId={workspaceId}
                canManage={canManage}
                onOpenPrompt={() => setTab("prompt")}
              />
            </div>
          )}
        </div>
      </div>
      <AgentChatPanel
        agentId={agent.id}
        agentName={agent.name}
        defaultModelId={agent.model_id}
        defaultModelParameters={agent.model_parameters}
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
  const { agentId } = useParams<"agentId">();
  const agentQuery = useAgent(workspaceId ?? "", agentId ?? "");

  if (!agentId) {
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
