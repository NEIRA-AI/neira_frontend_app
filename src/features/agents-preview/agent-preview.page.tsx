import { ChevronDown, CircleCheck, LoaderCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useBlocker, useNavigate, useParams } from "react-router";

import { useAuth } from "@/features/auth";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { ROUTES } from "@/shared/config/routes";

import backIcon from "./assets/back.svg";
import {
  initialHrAgentInstruction,
  type PreviewAgent,
} from "./model/preview-store";
import { useAgentsPreviewStore } from "./model/preview-store";
import {
  AgentEditor,
  type EditorTab,
  type PreviewVariable,
  type PromptVersion,
} from "./ui/agent-editor";
import {
  createDefaultEditorConfig,
  type AgentEditorConfig,
} from "./ui/agent-editor-state";
import {
  ExitWithoutSavingDialog,
  FullscreenPromptEditor,
  VariableDialog,
} from "./ui/agent-preview-dialogs";
import { AgentTestPanel } from "./ui/agent-test-panel";

type StoredEditorState = {
  variables: PreviewVariable[];
  config: AgentEditorConfig;
};

function defaultEditorState(): StoredEditorState {
  return {
    variables: [
      {
        id: "currentdate",
        name: "currentdate",
        type: "text",
        value: "currentdate",
      },
      { id: "username", name: "username", type: "text", value: "username" },
    ],
    config: createDefaultEditorConfig(),
  };
}

function readEditorState(key: string): StoredEditorState {
  const fallback = defaultEditorState();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;
    const state = parsed as Partial<StoredEditorState>;
    const config = state.config;
    return {
      variables: Array.isArray(state.variables)
        ? state.variables.filter(
            (item) =>
              item &&
              typeof item === "object" &&
              typeof item.id === "string" &&
              typeof item.name === "string",
          )
        : fallback.variables,
      config:
        config && typeof config === "object"
          ? {
              ...fallback.config,
              ...config,
              tools: Array.isArray(config.tools)
                ? config.tools.filter((item) => typeof item === "string")
                : fallback.config.tools,
              statuses: Array.isArray(config.statuses)
                ? config.statuses.filter(
                    (item) =>
                      item &&
                      typeof item === "object" &&
                      typeof item.id === "string" &&
                      typeof item.visible === "boolean",
                  )
                : fallback.config.statuses,
            }
          : fallback.config,
    };
  } catch {
    return fallback;
  }
}

function cloneEditorState(state: StoredEditorState): StoredEditorState {
  return {
    variables: state.variables.map((variable) => ({ ...variable })),
    config: {
      ...state.config,
      tools: [...state.config.tools],
      statuses: state.config.statuses.map((status) => ({ ...status })),
    },
  };
}

function createDraft(agent: PreviewAgent, template: string): PreviewAgent {
  return {
    ...agent,
    channels: [...agent.channels],
    instruction:
      agent.id === "agent-001" &&
      agent.instruction === initialHrAgentInstruction
        ? template
        : (agent.instruction ?? ""),
  };
}

function isSameDraft(a: PreviewAgent, b: PreviewAgent) {
  return (
    a.name === b.name &&
    a.role === b.role &&
    a.description === b.description &&
    a.model === b.model &&
    a.instruction === b.instruction &&
    a.welcomeMessage === b.welcomeMessage &&
    JSON.stringify(a.channels) === JSON.stringify(b.channels)
  );
}

function AgentDetail({
  agent,
  editorStorageKey,
  updateAgent,
  setAgentActive,
}: {
  agent: PreviewAgent;
  editorStorageKey: string;
  updateAgent: (
    id: string,
    changes: Partial<PreviewAgent>,
  ) => PreviewAgent | null;
  setAgentActive: (id: string, active: boolean) => PreviewAgent | null;
}) {
  const { t } = useTranslation("agentsPreview");
  const navigate = useNavigate();
  const initial = createDraft(agent, t("editor.promptFixture"));
  const [savedEditorState, setSavedEditorState] = useState(() =>
    readEditorState(editorStorageKey),
  );
  const [draft, setDraft] = useState(initial);
  const [savedDraft, setSavedDraft] = useState(initial);
  const [tab, setTab] = useState<EditorTab>("agent");
  const [variables, setVariables] = useState<PreviewVariable[]>(
    () => cloneEditorState(savedEditorState).variables,
  );
  const [editorConfig, setEditorConfig] = useState<AgentEditorConfig>(
    () => cloneEditorState(savedEditorState).config,
  );
  const [versions, setVersions] = useState<PromptVersion[]>([
    {
      id: "v2",
      label: t("editor.version", { number: 2 }),
      value: initial.instruction || "",
      status: "published",
    },
    {
      id: "v1",
      label: t("editor.version", { number: 1 }),
      value: agent.instruction || "",
      status: "draft",
    },
  ]);
  const [selectedVersion, setSelectedVersion] = useState("v2");
  const [isPublished, setIsPublished] = useState(agent.active);
  const [publishing, setPublishing] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [variableDialogOpen, setVariableDialogOpen] = useState(false);
  const [editingVariable, setEditingVariable] =
    useState<PreviewVariable | null>(null);
  const [variableDialogKey, setVariableDialogKey] = useState(0);
  const [toast, setToast] = useState("");
  const publishTimer = useRef<number | null>(null);
  const isDirty =
    !isSameDraft(draft, savedDraft) ||
    JSON.stringify({ variables, config: editorConfig }) !==
      JSON.stringify(savedEditorState);
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (!isDirty) return;
      event.preventDefault();
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [isDirty]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    return () => {
      if (publishTimer.current !== null)
        window.clearTimeout(publishTimer.current);
    };
  }, []);

  const changeDraft = (changes: Partial<PreviewAgent>) => {
    setDraft((current) => ({ ...current, ...changes }));
  };

  const save = (notice = true) => {
    const persisted = updateAgent(agent.id, {
      name: draft.name.trim() || agent.name,
      role: draft.role,
      description: draft.description,
      model: draft.model,
      channels: [...draft.channels],
      instruction: draft.instruction,
      welcomeMessage: draft.welcomeMessage,
    });
    if (!persisted) return;
    const next = { ...draft, name: persisted.name };
    setDraft(next);
    setSavedDraft(next);
    const nextEditorState = cloneEditorState({
      variables,
      config: editorConfig,
    });
    try {
      window.localStorage.setItem(
        editorStorageKey,
        JSON.stringify(nextEditorState),
      );
    } catch {
      // The preview remains usable if browser storage is unavailable.
    }
    setSavedEditorState(nextEditorState);
    if (draft.instruction !== savedDraft.instruction) {
      const id = crypto.randomUUID();
      setVersions((current) => [
        {
          id,
          label: t("editor.version", { number: current.length + 1 }),
          value: draft.instruction || "",
          status: "draft",
        },
        ...current,
      ]);
      setSelectedVersion(id);
    }
    if (notice) setToast(t("editor.savedToast"));
  };

  const publish = () => {
    if (publishing) return;
    setPublishing(true);
    publishTimer.current = window.setTimeout(() => {
      const promptChanged = draft.instruction !== savedDraft.instruction;
      save(false);
      setVersions((current) => {
        const publishedId = promptChanged ? current[0]?.id : selectedVersion;
        return current.map((version) => ({
          ...version,
          status: version.id === publishedId ? "published" : "draft",
        }));
      });
      setIsPublished(true);
      setPublishing(false);
      setToast(t("editor.publishedToast"));
      publishTimer.current = null;
    }, 850);
  };

  const requestExit = () => {
    navigate(ROUTES.AGENTS_PREVIEW);
  };

  const discard = () => {
    setDraft({ ...savedDraft, channels: [...savedDraft.channels] });
    const restored = cloneEditorState(savedEditorState);
    setVariables(restored.variables);
    setEditorConfig(restored.config);
    setToast(t("editor.discardedToast"));
  };

  const testConnection = () => {
    document
      .getElementById("agent-preview-test-panel")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    setToast(t("editor.testNotice"));
  };

  return (
    <div className="min-h-[calc(100dvh-var(--impersonation-banner-height,0px))] bg-page text-ink">
      <header className="sticky top-16 z-20 flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line bg-page px-4 py-3 md:px-8 lg:top-0 lg:px-10">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <button
            type="button"
            aria-label={t("editor.backToAgents")}
            onClick={requestExit}
            className="rounded-lg p-1 text-muted hover:bg-subtle hover:text-ink"
          >
            <img src={backIcon} alt="" />
          </button>
          <button
            type="button"
            className="hidden text-xs text-muted hover:text-brand md:inline"
            onClick={requestExit}
          >
            {t("editor.agentsBreadcrumb")}
          </button>
          <span className="hidden text-xs text-muted md:inline">/</span>
          <h1 className="truncate text-xl font-bold text-ink md:text-2xl">
            {draft.name}
          </h1>
          <Badge tone="brandSoft" title={t("previewNotice")}>
            {t("previewLabel")}
          </Badge>
          <Badge
            tone={
              agent.active && isPublished
                ? "success"
                : agent.active
                  ? "warning"
                  : "warning"
            }
          >
            {agent.active
              ? isPublished
                ? t("editor.published")
                : t("editor.draft")
              : t("editor.paused")}
          </Badge>
        </div>
        <div className="inline-flex rounded-lg border border-line p-0.5 text-xs">
          <button
            type="button"
            className={`min-w-12 rounded-md px-2 py-1.5 ${!agent.active ? "bg-danger-soft text-danger" : "text-muted hover:text-ink"}`}
            onClick={() => setAgentActive(agent.id, false)}
          >
            {t("offShort")}
          </button>
          <button
            type="button"
            className={`min-w-12 rounded-md px-2 py-1.5 ${agent.active ? "bg-success-soft text-success-ink" : "text-muted hover:text-ink"}`}
            onClick={() => setAgentActive(agent.id, true)}
          >
            {t("onShort")}
          </button>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          className="fixed top-24 left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-2 rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-xs font-medium text-success-ink shadow-lg"
        >
          <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
          <span>{toast}</span>
          <button
            type="button"
            className="ml-2"
            aria-label={t("dismissToast")}
            onClick={() => setToast("")}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}

      <div className="lg:flex lg:min-h-[calc(100dvh-80px)]">
        <div className="flex min-w-0 flex-1 flex-col px-4 pt-6 pb-4 md:px-8 lg:h-[calc(100dvh-80px)] lg:overflow-y-auto lg:pl-10 lg:pr-8 lg:pt-8">
          <div className="min-h-0 flex-1">
            <AgentEditor
              agent={draft}
              tab={tab}
              onTabChange={setTab}
              prompt={draft.instruction || ""}
              onPromptChange={(instruction) => changeDraft({ instruction })}
              versions={versions}
              selectedVersion={selectedVersion}
              onSelectVersion={(version) => {
                setSelectedVersion(version.id);
                changeDraft({ instruction: version.value });
              }}
              onOpenFullscreen={() => setFullscreen(true)}
              variables={variables}
              onAddVariable={() => {
                setEditingVariable(null);
                setVariableDialogKey((key) => key + 1);
                setVariableDialogOpen(true);
              }}
              onEditVariable={(variable) => {
                setEditingVariable(variable);
                setVariableDialogKey((key) => key + 1);
                setVariableDialogOpen(true);
              }}
              onDeleteVariable={(id) =>
                setVariables((current) =>
                  current.filter((item) => item.id !== id),
                )
              }
              onChangeAgent={changeDraft}
              config={editorConfig}
              onConfigChange={(changes) =>
                setEditorConfig((current) => ({ ...current, ...changes }))
              }
              onTestConnection={testConnection}
            />
          </div>
          <div className="relative z-20 mt-6 flex justify-end lg:sticky lg:bottom-3">
            <div className="flex max-w-full flex-wrap gap-2 rounded-2xl border border-line bg-surface/95 p-2 shadow-xl backdrop-blur">
              <Button
                size="sm"
                variant="outline"
                onClick={discard}
                disabled={!isDirty}
              >
                {t("cancel")}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => save()}
                disabled={!isDirty}
              >
                {t("editor.save")}
              </Button>
              <Button
                size="sm"
                className="min-w-32"
                onClick={publish}
                disabled={publishing}
              >
                {publishing ? (
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />
                ) : null}
                {publishing ? t("editor.publishing") : t("editor.publish")}
                {!publishing && (
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                )}
              </Button>
            </div>
          </div>
        </div>
        <div id="agent-preview-test-panel">
          <AgentTestPanel
            key={agent.id}
            agent={draft}
            model={draft.model}
            onModelChange={(model) => changeDraft({ model })}
          />
        </div>
      </div>

      <ExitWithoutSavingDialog
        open={blocker.state === "blocked"}
        onClose={() => blocker.reset?.()}
        onExit={() => blocker.proceed?.()}
      />
      <VariableDialog
        key={variableDialogKey}
        open={variableDialogOpen}
        variable={editingVariable}
        onClose={() => setVariableDialogOpen(false)}
        onSave={(variable) => {
          setVariables((current) =>
            current.some((item) => item.id === variable.id)
              ? current.map((item) =>
                  item.id === variable.id ? variable : item,
                )
              : [...current, variable],
          );
          setVariableDialogOpen(false);
        }}
      />
      <FullscreenPromptEditor
        open={fullscreen}
        prompt={draft.instruction || ""}
        onPromptChange={(instruction) => changeDraft({ instruction })}
        onClose={() => setFullscreen(false)}
        onSave={() => {
          save();
          setFullscreen(false);
        }}
        onTest={() => {
          setFullscreen(false);
          testConnection();
        }}
      />
    </div>
  );
}

export function AgentPreviewPage() {
  const { agentId } = useParams();
  const { t } = useTranslation("agentsPreview");
  const navigate = useNavigate();
  const { user, workspaceId } = useAuth();
  const { agents, updateAgent, setAgentActive } = useAgentsPreviewStore();
  const agent = agents.find((item) => item.id === agentId);

  if (!agent) {
    return (
      <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 bg-page p-6 text-center text-ink">
        <h1 className="text-xl font-semibold">{t("editor.notFound")}</h1>
        <p className="text-sm text-muted">{t("editor.notFoundDescription")}</p>
        <Button onClick={() => navigate(ROUTES.AGENTS_PREVIEW)}>
          {t("editor.backToAgents")}
        </Button>
      </div>
    );
  }

  return (
    <AgentDetail
      key={`${user?.id}:${workspaceId}:${agent.id}`}
      agent={agent}
      editorStorageKey={`neira.agents-preview.editor.v1.${user?.id}:${workspaceId}:${agent.id}`}
      updateAgent={updateAgent}
      setAgentActive={setAgentActive}
    />
  );
}

export const Component = AgentPreviewPage;
