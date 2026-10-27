import {
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Expand,
  MessageCircle,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import type { PreviewAgent } from "../model/preview-store";
import type { AgentEditorConfig } from "./agent-editor-state";
import historyIcon from "../assets/history.svg";
import plusIcon from "../assets/editor-plus.svg";

export type EditorTab =
  | "agent"
  | "tools"
  | "statuses"
  | "channels"
  | "text"
  | "settings"
  | "overview";

export type PreviewVariable = {
  id: string;
  name: string;
  type: "text" | "number";
  value: string;
};

export type PromptVersion = {
  id: string;
  label: string;
  value: string;
  status: "draft" | "published";
};

const tabs: EditorTab[] = [
  "agent",
  "tools",
  "statuses",
  "channels",
  "text",
  "settings",
  "overview",
];

const channelOptions = [
  { value: "Telegram", label: "Telegram Bot" },
  { value: "VK", label: "VK Community" },
  { value: "Instagram", label: "Instagram" },
  { value: "WhatsApp", label: "WhatsApp" },
];

function SettingToggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 border-b border-line py-3 last:border-0">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{label}</span>
        <span className="mt-1 block text-xs text-muted">{description}</span>
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-brand-fill" : "bg-subtle"}`}
      >
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span
          className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`}
        />
      </span>
    </label>
  );
}

export function AgentEditor({
  agent,
  tab,
  onTabChange,
  prompt,
  onPromptChange,
  versions,
  selectedVersion,
  onSelectVersion,
  onOpenFullscreen,
  variables,
  onAddVariable,
  onEditVariable,
  onDeleteVariable,
  onChangeAgent,
  config,
  onConfigChange,
  onTestConnection,
}: {
  agent: PreviewAgent;
  tab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  prompt: string;
  onPromptChange: (value: string) => void;
  versions: PromptVersion[];
  selectedVersion: string;
  onSelectVersion: (version: PromptVersion) => void;
  onOpenFullscreen: () => void;
  variables: PreviewVariable[];
  onAddVariable: () => void;
  onEditVariable: (variable: PreviewVariable) => void;
  onDeleteVariable: (id: string) => void;
  onChangeAgent: (changes: Partial<PreviewAgent>) => void;
  config: AgentEditorConfig;
  onConfigChange: (changes: Partial<AgentEditorConfig>) => void;
  onTestConnection: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  const toolOptions = [
    { value: "amoCRM", label: "amoCRM" },
    { value: "knowledgeBase", label: t("editor.knowledgeBase") },
    { value: "calendar", label: t("editor.calendar") },
    { value: "HTTP API", label: "HTTP API" },
  ];
  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedTool, setSelectedTool] = useState("");
  const [newChannel, setNewChannel] = useState("Telegram");
  const [newStatus, setNewStatus] = useState("");
  const statusCopy = {
    new: [t("editor.statusNew"), t("editor.statusNewDescription")],
    qualification: [
      t("editor.statusQualification"),
      t("editor.statusQualificationDescription"),
    ],
    interest: [
      t("editor.statusInterest"),
      t("editor.statusInterestDescription"),
    ],
    target: [t("editor.statusTarget"), t("editor.statusTargetDescription")],
  };

  return (
    <div className="min-w-0 lg:pb-24">
      <div
        role="tablist"
        aria-label={t("editor.tabsLabel")}
        className="mb-3 flex min-w-0 items-center gap-1 overflow-x-auto pb-1 [scrollbar-width:none]"
      >
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            className={`h-[37px] shrink-0 rounded-xl px-4 text-sm font-medium transition-colors ${tab === item ? "bg-brand-soft text-brand" : "text-muted hover:bg-subtle hover:text-ink"}`}
            onClick={() => onTabChange(item)}
          >
            {t(`editor.tabs.${item}`)}
          </button>
        ))}
      </div>

      {tab === "agent" && (
        <div className="space-y-3">
          <section className="rounded-2xl bg-surface p-4 shadow-sm md:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-ink">
                {t("editor.systemPrompt")}
              </h2>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onOpenFullscreen}
                aria-haspopup="dialog"
              >
                <Expand aria-hidden="true" className="size-4" />
                {t("editor.openFullEditor")}
              </Button>
            </div>
            <div className="relative rounded-xl bg-subtle">
              <textarea
                aria-label={t("editor.systemPrompt")}
                className="min-h-[300px] w-full resize-y rounded-xl bg-transparent px-3 py-3 pb-7 text-xs leading-[1.38] text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40 md:min-h-[310px]"
                value={prompt}
                onChange={(event) => onPromptChange(event.target.value)}
              />
              <span className="absolute right-3 bottom-2 text-[10px] text-muted">
                {prompt.length}
              </span>
            </div>
            <div className="relative mt-4">
              <button
                type="button"
                aria-expanded={historyOpen}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-subtle px-3 text-xs font-medium text-ink hover:bg-brand-soft"
                onClick={() => setHistoryOpen((current) => !current)}
              >
                <img src={historyIcon} alt="" />
                {t("editor.historyCount", { count: versions.length })}
                <ChevronDown aria-hidden="true" className="size-3" />
              </button>
              {historyOpen && (
                <div className="absolute top-full left-0 z-30 mt-2 min-w-[240px] rounded-xl border border-line bg-surface p-1 shadow-xl">
                  {versions.map((version) => (
                    <button
                      key={version.id}
                      type="button"
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs text-ink hover:bg-subtle"
                      onClick={() => {
                        onSelectVersion(version);
                        setHistoryOpen(false);
                      }}
                    >
                      <span>{version.label}</span>
                      <Badge
                        tone={
                          version.status === "published" ? "success" : "neutral"
                        }
                      >
                        {version.status === "published"
                          ? t("editor.published")
                          : t("editor.draft")}
                      </Badge>
                      {selectedVersion === version.id && (
                        <Check
                          aria-hidden="true"
                          className="size-3 text-brand"
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="rounded-2xl bg-surface p-4 shadow-sm md:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 text-base font-semibold text-ink">
                {t("editor.variables")}
                <CircleHelp aria-hidden="true" className="size-4 text-muted" />
              </h2>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-xs text-brand hover:underline"
                onClick={onAddVariable}
              >
                <img src={plusIcon} alt="" />
                {t("editor.add")}
              </button>
            </div>
            {variables.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-line p-5 text-center text-xs text-muted">
                {t("editor.variablesEmpty")}
              </div>
            ) : (
              <div className="mt-4 space-y-1.5">
                {variables.map((variable) => (
                  <div
                    key={variable.id}
                    className="group flex items-center gap-2 rounded-lg bg-subtle px-3 py-2.5 text-xs text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="size-3 rounded-full border border-muted"
                    />
                    <button
                      type="button"
                      className="min-w-0 flex-1 truncate text-left"
                      onClick={() => onEditVariable(variable)}
                    >
                      {variable.name}{" "}
                      <span className="text-muted">
                        • {variable.value || variable.type}
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={t("editor.deleteNamed", {
                        name: variable.name,
                      })}
                      className="opacity-60 hover:text-danger group-hover:opacity-100"
                      onClick={() => onDeleteVariable(variable.id)}
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {tab === "tools" && (
        <section className="rounded-2xl bg-surface p-5 shadow-sm md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-ink">
                {t("editor.toolsTitle")}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t("editor.toolsDescription")}
              </p>
            </div>
            <span className="rounded-full bg-brand-soft p-2 text-brand">
              <BookOpen aria-hidden="true" className="size-5" />
            </span>
          </div>
          {config.tools.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-line p-8 text-center">
              <p className="text-sm font-medium text-ink">
                {t("editor.toolsEmpty")}
              </p>
              <p className="mt-1 text-xs text-muted">
                {t("editor.toolsEmptyDescription")}
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-2">
              {config.tools.map((tool) => (
                <div
                  key={tool}
                  className="flex items-center gap-3 rounded-xl bg-subtle px-4 py-3"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    ⌘
                  </span>
                  <span className="flex-1 text-sm text-ink">
                    {toolOptions.find((option) => option.value === tool)
                      ?.label || tool}
                  </span>
                  <Badge tone="success">{t("editor.toolAdded")}</Badge>
                  <button
                    type="button"
                    aria-label={t("editor.deleteNamed", { name: tool })}
                    className="text-muted hover:text-danger"
                    onClick={() =>
                      onConfigChange({
                        tools: config.tools.filter((item) => item !== tool),
                      })
                    }
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <Select
              ariaLabel={t("editor.selectTool")}
              value={selectedTool || "none"}
              onValueChange={setSelectedTool}
              options={[
                { value: "none", label: t("editor.chooseTool") },
                ...toolOptions,
              ]}
            />
            <Button
              variant="outline"
              disabled={
                !selectedTool ||
                selectedTool === "none" ||
                config.tools.includes(selectedTool)
              }
              onClick={() =>
                onConfigChange({ tools: [...config.tools, selectedTool] })
              }
            >
              <Plus aria-hidden="true" className="size-4" /> {t("editor.add")}
            </Button>
          </div>
        </section>
      )}

      {tab === "statuses" && (
        <section className="rounded-2xl bg-surface p-5 shadow-sm md:p-6">
          <h2 className="text-base font-semibold text-ink">
            {t("editor.statusesTitle")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {t("editor.statusesDescription")}
          </p>
          <div className="mt-5 space-y-2">
            {config.statuses.map((status) => (
              <div
                key={status.id}
                className="flex items-center gap-3 rounded-xl bg-subtle px-3 py-3"
              >
                <span
                  className={`size-2.5 shrink-0 rounded-full ${status.visible ? "bg-success" : "bg-muted"}`}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {statusCopy[status.id as keyof typeof statusCopy]?.[0] ||
                      status.name}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {statusCopy[status.id as keyof typeof statusCopy]?.[1] ||
                      status.description}
                  </p>
                </div>
                {status.system && (
                  <Badge tone="neutral">{t("editor.statusSystem")}</Badge>
                )}
                {!status.system && (
                  <label className="flex items-center gap-1 text-xs text-muted">
                    <input
                      type="checkbox"
                      checked={status.visible}
                      onChange={(event) =>
                        onConfigChange({
                          statuses: config.statuses.map((item) =>
                            item.id === status.id
                              ? { ...item, visible: event.target.checked }
                              : item,
                          ),
                        })
                      }
                      className="accent-brand-fill"
                    />
                    {t("editor.statusVisible")}
                  </label>
                )}
              </div>
            ))}
          </div>
          <form
            className="mt-5 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const name = newStatus.trim();
              if (!name) return;
              onConfigChange({
                statuses: [
                  ...config.statuses,
                  {
                    id: crypto.randomUUID(),
                    name,
                    description: t("editor.customStatusDescription"),
                    visible: true,
                  },
                ],
              });
              setNewStatus("");
            }}
          >
            <Input
              aria-label={t("editor.statusNameLabel")}
              placeholder={t("editor.newStatusPlaceholder")}
              value={newStatus}
              onChange={(event) => setNewStatus(event.target.value)}
            />
            <Button
              type="submit"
              variant="outline"
              disabled={!newStatus.trim()}
            >
              <Plus aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">{t("editor.add")}</span>
            </Button>
          </form>
        </section>
      )}

      {tab === "channels" && (
        <section className="rounded-2xl bg-surface p-5 shadow-sm md:p-6">
          <h2 className="text-base font-semibold text-ink">
            {t("editor.channelsTitle")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {t("editor.channelsDescription")}
          </p>
          {agent.channels.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-line p-8 text-center">
              <MessageCircle
                aria-hidden="true"
                className="mx-auto size-7 text-brand"
              />
              <p className="mt-3 text-sm font-medium text-ink">
                {t("editor.channelsEmpty")}
              </p>
              <p className="mt-1 text-xs text-muted">
                {t("editor.channelsEmptyDescription")}
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-2">
              {agent.channels.map((channel) => (
                <div
                  key={channel}
                  className="flex items-center gap-3 rounded-xl bg-subtle px-4 py-3"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <MessageCircle aria-hidden="true" className="size-4" />
                  </span>
                  <span className="flex-1 text-sm text-ink">{channel}</span>
                  <Badge tone="success">{t("editor.channelConnected")}</Badge>
                  <button
                    type="button"
                    aria-label={t("editor.removeChannel", { name: channel })}
                    className="text-muted hover:text-danger"
                    onClick={() =>
                      onChangeAgent({
                        channels: agent.channels.filter(
                          (item) => item !== channel,
                        ),
                      })
                    }
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <Select
              ariaLabel={t("editor.selectChannel")}
              value={newChannel}
              onValueChange={setNewChannel}
              options={channelOptions}
            />
            <Button
              variant="outline"
              disabled={agent.channels.includes(newChannel)}
              onClick={() =>
                onChangeAgent({ channels: [...agent.channels, newChannel] })
              }
            >
              <Plus aria-hidden="true" className="size-4" />
              {t("editor.addChannel")}
            </Button>
          </div>
        </section>
      )}

      {tab === "text" && (
        <section className="space-y-5 rounded-2xl bg-surface p-5 shadow-sm md:p-6">
          <div>
            <h2 className="text-base font-semibold text-ink">
              {t("editor.textTitle")}
            </h2>
            <p className="mt-1 text-xs text-muted">
              {t("editor.textDescription")}
            </p>
          </div>
          <label className="block text-sm font-medium text-ink">
            {t("editor.welcomeMessage")}
            <textarea
              className="mt-2 min-h-28 w-full rounded-xl border border-line bg-subtle p-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              value={agent.welcomeMessage || ""}
              onChange={(event) =>
                onChangeAgent({ welcomeMessage: event.target.value })
              }
              placeholder={t("editor.welcomePlaceholder")}
            />
          </label>
          <div className="rounded-xl bg-subtle p-4 text-xs leading-relaxed text-muted">
            {t("editor.textPreviewNote")}
          </div>
          <SettingToggle
            label={t("editor.splitMessages")}
            description={t("editor.splitMessagesDescription")}
            checked={config.splitMessages}
            onChange={(splitMessages) => onConfigChange({ splitMessages })}
          />
          <SettingToggle
            label={t("editor.typingEmulation")}
            description={t("editor.typingEmulationDescription")}
            checked={config.typingEmulation}
            onChange={(typingEmulation) => onConfigChange({ typingEmulation })}
          />
        </section>
      )}

      {tab === "settings" && (
        <section className="space-y-5 rounded-2xl bg-surface p-5 shadow-sm md:p-6">
          <div>
            <h2 className="text-base font-semibold text-ink">
              {t("editor.settingsTitle")}
            </h2>
            <p className="mt-1 text-xs text-muted">
              {t("editor.settingsDescription")}
            </p>
          </div>
          <label className="block text-sm font-medium text-ink">
            {t("editor.name")}
            <Input
              className="mt-2"
              value={agent.name}
              onChange={(event) => onChangeAgent({ name: event.target.value })}
            />
          </label>
          <label className="block text-sm font-medium text-ink">
            {t("editor.role")}
            <Input
              className="mt-2"
              value={agent.role}
              onChange={(event) => onChangeAgent({ role: event.target.value })}
            />
          </label>
          <label className="block text-sm font-medium text-ink">
            {t("editor.description")}
            <textarea
              className="mt-2 min-h-28 w-full rounded-xl border border-line bg-subtle p-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              value={agent.description}
              onChange={(event) =>
                onChangeAgent({ description: event.target.value })
              }
            />
          </label>
          <SettingToggle
            label={t("editor.accumulateMessages")}
            description={t("editor.accumulateMessagesDescription")}
            checked={config.messageAccumulation}
            onChange={(messageAccumulation) =>
              onConfigChange({ messageAccumulation })
            }
          />
          <SettingToggle
            label={t("editor.useHistory")}
            description={t("editor.useHistoryDescription")}
            checked={config.historyAccumulation}
            onChange={(historyAccumulation) =>
              onConfigChange({ historyAccumulation })
            }
          />
        </section>
      )}

      {tab === "overview" && (
        <div className="mx-auto max-w-[660px] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
            <p className="text-sm font-medium text-ink">
              {t("editor.offerTitle")}
              <br />
              {t("editor.offerDescription")}
            </p>
            <Button size="sm" onClick={() => onTabChange("agent")}>
              {t("editor.orderSetup")}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-ink">{agent.name}</h2>
            <Badge tone={agent.active ? "success" : "warning"}>
              {agent.active ? t("editor.active") : t("editor.stopped")}
            </Badge>
          </div>
          <section className="flex min-h-[440px] flex-col rounded-2xl bg-surface p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-ink">
                {t("editor.titlePlaceholder")}
              </h3>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-xs text-brand underline"
                onClick={() => onTabChange("agent")}
              >
                <CircleHelp aria-hidden="true" className="size-4" />
                {t("editor.howToCreate")}
              </button>
            </div>
            <div className="rounded-xl bg-subtle px-4 py-3">
              <span className="block text-xs text-muted">
                {t("editor.model")}
              </span>
              <span className="block text-sm text-ink">{agent.model}</span>
            </div>
            <label className="mt-3 block rounded-xl bg-subtle px-4 py-3 text-xs text-muted">
              {t("editor.privateNote")}
              <textarea
                className="mt-2 min-h-16 w-full resize-y bg-transparent text-sm text-ink outline-none"
                placeholder={t("editor.privateNotePlaceholder")}
                value={config.privateNote}
                onChange={(event) =>
                  onConfigChange({ privateNote: event.target.value })
                }
              />
            </label>
            <div className="mt-auto flex justify-end border-t border-line pt-4">
              <Button onClick={onTestConnection}>
                {t("editor.testConnection")}
              </Button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
