import * as Popover from "@radix-ui/react-popover";
import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronDown, Settings2, X } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { toolText, useToolCatalog, type ToolSelection } from "@/features/tools";
import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/select";
import {
  bufferingDraft,
  bufferingValue,
  type MessageBufferingConfiguration,
} from "./message-buffering";
import { MessageBufferingFields } from "./message-buffering-fields";
import { TestToolSettings } from "./test-tool-settings";
import { TestVariableValues } from "./test-variable-values";
import { testPromptVariableValues } from "./test-prompt-variables";
import {
  editableModelParameters,
  type ModelConfiguration,
  type ModelOption,
} from "./model-configuration";
import { testSessionError, testSessionErrorCode } from "./test-session-error";

export type TestSandboxConfiguration = {
  tools: ToolSelection[];
  variables: Record<string, string>;
  messageBuffering: MessageBufferingConfiguration;
};
type SettingsProps = {
  workspaceId: string;
  agentCalendar?: ToolSelection;
  revision: number | null;
  value: TestSandboxConfiguration;
  prompt: {
    number: number;
    template: string;
    savedTemplate: string;
    changed: boolean;
  };
  model: ModelConfiguration;
  modelLabel: string;
  modelOption: ModelOption | undefined;
  disabled: boolean;
  onApply: (
    value: TestSandboxConfiguration,
    refreshPrompt: boolean,
    expectedRevision: number | null,
  ) => Promise<void>;
  onReload: () => Promise<{
    value: TestSandboxConfiguration;
    revision: number | null;
  }>;
};

function SettingsForm({
  value,
  agentCalendar,
  prompt,
  model,
  modelLabel,
  modelOption,
  workspaceId,
  revision,
  onApply,
  onReload,
  onClose,
}: Omit<SettingsProps, "disabled"> & { onClose: () => void }) {
  const { t, i18n } = useTranslation("agents");
  const id = useId();
  const catalog = useToolCatalog(workspaceId);
  const [draft, setDraft] = useState(value);
  const [bufferDraft, setBufferDraft] = useState(() =>
    bufferingDraft(value.messageBuffering),
  );
  const parsedBuffering = bufferingValue(bufferDraft);
  const [refreshPrompt, setRefreshPrompt] = useState(false);
  const [pending, setPending] = useState(false);
  const [reloading, setReloading] = useState(false);
  const [baseRevision, setBaseRevision] = useState(revision);
  const [conflict, setConflict] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reloadRef = useRef<HTMLButtonElement>(null);
  const restoreAfterReload = useRef(false);
  useLayoutEffect(() => {
    if (pending) return;
    if (conflict) reloadRef.current?.focus();
    else if (restoreAfterReload.current) {
      const target =
        formRef.current?.querySelector<HTMLElement>("textarea") ??
        formRef.current?.querySelector<HTMLElement>("button");
      target?.focus();
      restoreAfterReload.current = false;
    }
  }, [conflict, pending]);
  const [error, setError] = useState<string | null>(null);
  const template = refreshPrompt ? prompt.savedTemplate : prompt.template;
  const variables = testPromptVariableValues(template, draft.variables);
  const modelOverrides = editableModelParameters(modelOption).flatMap(
    ({ name }) => {
      const value = model.parameters[name];
      return value == null
        ? []
        : [
            t("modelConfiguration.parameterSummary", {
              name: t(`modelConfiguration.parameters.${name}`),
              value,
            }),
          ];
    },
  );
  const reasoning = model.parameters.reasoning_effort;
  if (reasoning && modelOption?.reasoning_efforts?.includes(reasoning))
    modelOverrides.push(
      t("modelConfiguration.reasoningSummary", {
        name: t("modelConfiguration.parameters.reasoning_effort"),
        value: t(`modelConfiguration.reasoningEfforts.${reasoning}`),
      }),
    );
  const available = (catalog.data ?? []).filter(
    (tool) =>
      tool.ready &&
      tool.actions.length > 0 &&
      (!tool.requires_connection ||
        (tool.id === "google_calendar" && agentCalendar?.google_calendar)) &&
      !draft.tools.some((selection) => selection.tool_id === tool.id),
  );
  const changed =
    refreshPrompt ||
    JSON.stringify({
      ...value,
      variables: testPromptVariableValues(template, value.variables),
    }) !==
      JSON.stringify({
        ...draft,
        variables,
        messageBuffering: parsedBuffering,
      });
  function changeTool(id: string, change: Partial<ToolSelection>) {
    setDraft((current) => ({
      ...current,
      tools: current.tools.map((tool) =>
        tool.tool_id === id ? { ...tool, ...change } : tool,
      ),
    }));
  }

  return (
    <form
      ref={formRef}
      tabIndex={-1}
      className="flex max-h-[min(720px,calc(var(--radix-popover-content-available-height)-16px))] flex-col"
      onSubmit={(event) => {
        event.preventDefault();
        if (pending || !changed || conflict || !parsedBuffering) return;
        setPending(true);
        setError(null);
        void onApply(
          { ...draft, variables, messageBuffering: parsedBuffering },
          refreshPrompt,
          baseRevision,
        )
          .then(onClose, (reason: unknown) => {
            setError(testSessionError(reason, t));
            setConflict(
              testSessionErrorCode(reason) === "test_configuration_conflict",
            );
          })
          .finally(() => setPending(false));
      }}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 px-4 pt-4">
        <h3 className="text-sm font-semibold">{t("testSessions.settings")}</h3>
        <Popover.Close
          aria-label={t("testSessions.closeSettings")}
          className="grid size-8 cursor-pointer place-items-center rounded-lg text-muted-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand"
          disabled={pending}
        >
          <X aria-hidden="true" className="size-4" />
        </Popover.Close>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
        <div className="mt-4 border-b border-line pb-4 text-xs leading-5">
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 font-medium">
            <span>
              {t("testSessions.currentPrompt", { number: prompt.number })}
            </span>
            <span>{modelLabel}</span>
          </div>
          {!!modelOverrides.length && (
            <p className="mt-1 break-words text-muted-strong">
              {modelOverrides.join(" · ")}
            </p>
          )}
          <details className="group/prompt mt-2">
            <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-muted-strong hover:text-brand focus-visible:outline-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
              <span>{t("testSessions.promptPreview")}</span>
              <span className="grid size-9 shrink-0 place-items-center">
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 group-open/prompt:rotate-180"
                />
              </span>
            </summary>
            <p className="mt-2 max-h-40 overflow-y-auto rounded-lg bg-subtle p-3 whitespace-pre-wrap break-words text-ink">
              {template || "—"}
            </p>
          </details>
          {prompt.changed && (
            <label className="mt-3 flex cursor-pointer items-start gap-2 text-ink">
              <input
                checked={refreshPrompt}
                className="mt-1 accent-brand"
                disabled={pending}
                onChange={(event) => setRefreshPrompt(event.target.checked)}
                type="checkbox"
              />
              <span>
                {t("testSessions.promptUpdated")}
                <span className="block text-muted-strong">
                  {t("testSessions.reloadPrompt")}
                </span>
              </span>
            </label>
          )}
        </div>
        <section
          className="mt-4 border-b border-line pb-4"
          aria-label={t("replySettings.buffering")}
        >
          <MessageBufferingFields
            value={bufferDraft}
            disabled={pending || conflict}
            onChange={setBufferDraft}
          />
        </section>
        <section
          className="mt-4 border-b border-line pb-4"
          aria-labelledby={`${id}-tools`}
        >
          <h4 className="text-sm font-semibold" id={`${id}-tools`}>
            {t("testSessions.tools")}
          </h4>
          {catalog.isPending ? (
            <p className="mt-2 text-xs text-muted-strong">
              {t("testSessions.loading")}
            </p>
          ) : catalog.isError ? (
            <div className="mt-2 text-xs text-danger" role="alert">
              <p>{t("testSessions.loadError")}</p>
              <Button
                className="mt-1"
                onClick={() => void catalog.refetch()}
                size="sm"
                variant="ghost"
              >
                {t("retry")}
              </Button>
            </div>
          ) : (
            <>
              {draft.tools.length === 0 && (
                <p className="mt-2 text-xs leading-5 text-muted-strong">
                  {t("testSessions.noTools")}
                </p>
              )}
              {draft.tools.map((selection) => {
                const tool = catalog.data?.find(
                  (item) => item.id === selection.tool_id,
                );
                if (!tool) return null;
                return (
                  <TestToolSettings
                    key={tool.id}
                    tool={tool}
                    selection={selection}
                    disabled={pending}
                    onChange={(change) => changeTool(tool.id, change)}
                  />
                );
              })}
              {available.length > 0 && (
                <Select
                  ariaLabel={t("testSessions.addTool")}
                  className="mt-3 min-h-9 w-full text-xs"
                  disabled={pending}
                  onValueChange={(toolId) => {
                    const tool = available.find((item) => item.id === toolId);
                    if (!tool) return;
                    const calendar =
                      tool.id === "google_calendar" ? agentCalendar : undefined;
                    setDraft((current) => ({
                      ...current,
                      tools: [
                        ...current.tools,
                        {
                          ...calendar,
                          tool_id: tool.id,
                          enabled: true,
                          enabled_actions: calendar?.enabled_actions.length
                            ? calendar.enabled_actions
                            : tool.actions.map((action) => action.id),
                        },
                      ],
                    }));
                  }}
                  options={[
                    {
                      value: "__add__",
                      label: t("testSessions.addTool"),
                      disabled: true,
                    },
                    ...available.map((tool) => ({
                      value: tool.id,
                      label: toolText(tool.name, i18n.language),
                    })),
                  ]}
                  value="__add__"
                />
              )}
            </>
          )}
        </section>
        <TestVariableValues
          template={template}
          values={variables}
          disabled={pending}
          onChange={(variables) =>
            setDraft((current) => ({ ...current, variables }))
          }
        />
        {error && (
          <div className="mt-3 text-xs leading-5 text-danger" role="alert">
            <p>{error}</p>
            {conflict && (
              <Button
                ref={reloadRef}
                className="mt-2"
                disabled={pending}
                size="sm"
                variant="outline"
                onClick={() => {
                  // Keep focus inside the popover while its reload button is disabled
                  // and then removed together with the conflict message.
                  formRef.current?.focus();
                  setPending(true);
                  setReloading(true);
                  void onReload()
                    .then(
                      (current) => {
                        restoreAfterReload.current = true;
                        setDraft(current.value);
                        setBufferDraft(
                          bufferingDraft(current.value.messageBuffering),
                        );
                        setBaseRevision(current.revision);
                        setRefreshPrompt(false);
                        setConflict(false);
                        setError(null);
                      },
                      (reason: unknown) =>
                        setError(testSessionError(reason, t)),
                    )
                    .finally(() => {
                      setPending(false);
                      setReloading(false);
                    });
                }}
              >
                {t(
                  reloading
                    ? "testSessions.loading"
                    : "testSessions.reloadSettings",
                )}
              </Button>
            )}
          </div>
        )}
      </div>
      <div className="shrink-0 border-t border-line p-3">
        <Button
          className="w-full"
          disabled={
            pending ||
            conflict ||
            !changed ||
            !parsedBuffering ||
            catalog.isPending ||
            catalog.isError
          }
          type="submit"
        >
          {t(
            reloading
              ? "testSessions.loading"
              : pending
                ? "testSessions.applying"
                : "testSessions.apply",
          )}
        </Button>
      </div>
    </form>
  );
}

export function TestSessionConfigurationPopover(props: SettingsProps) {
  const { t } = useTranslation("agents");
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const openedWithPointer = useRef(false);
  return (
    <Tooltip.Provider delayDuration={200}>
      <Popover.Root open={open && !props.disabled} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <Button
            aria-label={t("testSessions.settings")}
            className="size-9 shrink-0 rounded-lg p-0"
            disabled={props.disabled}
            onPointerDown={() => {
              openedWithPointer.current = true;
            }}
            onKeyDown={() => {
              openedWithPointer.current = false;
            }}
            title={t("testSessions.settings")}
            variant="outline"
          >
            <Settings2 aria-hidden="true" className="size-4" />
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            onEscapeKeyDown={(event) => {
              if (
                event.target instanceof Element &&
                event.target.closest("[data-test-variable-editor]")
              )
                event.preventDefault();
            }}
            ref={contentRef}
            onOpenAutoFocus={(event) => {
              if (openedWithPointer.current) {
                event.preventDefault();
                contentRef.current?.focus({ preventScroll: true });
              }
            }}
            align="end"
            collisionPadding={12}
            aria-label={t("testSessions.settings")}
            sideOffset={8}
            className="z-50 w-[min(420px,calc(100vw-24px))] overflow-hidden rounded-xl border border-line bg-surface text-ink shadow-lg outline-none"
          >
            <SettingsForm {...props} onClose={() => setOpen(false)} />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </Tooltip.Provider>
  );
}
