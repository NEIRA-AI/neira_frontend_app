import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import type { ModelParameters } from "../api/agents-api";
import type { AgentRunRead } from "../api/agent-test-api";
import {
  testRunErrorKey,
  testRunStatusKey,
  testRunStepKey,
  testRunToolKey,
} from "./agent-test-labels";
import {
  AgentRunTimeContext,
  AgentRunToolResult,
} from "./agent-run-time-context";

function readCount(details: Record<string, unknown>, key: string) {
  const value = details[key];
  return typeof value === "number" && Number.isInteger(value) && value >= 0
    ? value
    : null;
}

function RunContext({ run }: { run: AgentRunRead }) {
  const contextTitleId = useId();
  const { t } = useTranslation("agents");
  const details =
    run.steps.find((step) => step.kind === "context_build")?.details ?? {};
  const available = readCount(details, "history_messages_available");
  const included = readCount(details, "history_messages_included");
  const omitted = readCount(details, "history_messages_omitted");
  const omittedByLimit =
    readCount(details, "history_messages_omitted_by_limit") ?? 0;
  const omittedByBudget =
    readCount(details, "history_messages_omitted_by_budget") ?? 0;
  const otherOmitted = Math.max(
    0,
    (omitted ?? 0) - omittedByLimit - omittedByBudget,
  );
  const excludedFailed =
    readCount(details, "history_messages_excluded_failed") ?? 0;
  const excludedRunning =
    readCount(details, "history_messages_excluded_running") ?? 0;
  const estimated = readCount(details, "input_tokens_estimate");
  const budget = readCount(details, "model_input_token_budget");
  const providerRejected =
    run.error_code === "context_too_large" &&
    run.steps.some(
      (step) =>
        step.kind === "model_turn" &&
        step.details.error_code === "context_too_large",
    );
  const rejected =
    details.context_rejected === true ||
    (details.context_rejected === undefined &&
      run.error_code === "context_too_large" &&
      !providerRejected);
  const currentUserIndex = run.request_messages.findLastIndex(
    (message) => message.role === "user",
  );

  return (
    <section
      aria-labelledby={contextTitleId}
      className="rounded-xl border border-line p-4"
    >
      <h3 className="text-sm font-semibold" id={contextTitleId}>
        {t("chat.traceContextTitle")}
      </h3>
      <p className="mt-1 text-xs leading-5 text-muted">
        {t(
          run.status === "completed"
            ? "chat.traceContextSent"
            : "chat.traceContextPrepared",
        )}
      </p>
      {(rejected || providerRejected) && (
        <p className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-xs leading-5 text-danger">
          {t(
            rejected
              ? "chat.traceContextNotSent"
              : "chat.traceContextProviderLimit",
          )}
        </p>
      )}
      <div className="mt-3 space-y-1 text-xs leading-5 text-muted">
        {estimated !== null && budget !== null && (
          <p>{t("chat.traceContextBudget", { estimated, budget })}</p>
        )}
        {available !== null &&
          included !== null &&
          (available > 0 ? (
            <p>{t("chat.traceContextHistory", { available, included })}</p>
          ) : (
            <p>{t("chat.traceContextNoHistory")}</p>
          ))}
        {omittedByLimit > 0 && (
          <p>
            {t("chat.traceContextOmittedByLimit", { count: omittedByLimit })}
          </p>
        )}
        {omittedByBudget > 0 && (
          <p>
            {t("chat.traceContextOmittedByBudget", { count: omittedByBudget })}
          </p>
        )}
        {otherOmitted > 0 && (
          <p>{t("chat.traceContextOmittedLegacy", { count: otherOmitted })}</p>
        )}
        {excludedFailed > 0 && (
          <p>
            {t("chat.traceContextExcludedFailed", { count: excludedFailed })}
          </p>
        )}
        {excludedRunning > 0 && (
          <p>
            {t("chat.traceContextExcludedRunning", { count: excludedRunning })}
          </p>
        )}
        {!run.prompt_content && <p>{t("chat.traceContextNoPrompt")}</p>}
      </div>
      {run.request_messages.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{t("chat.traceContextEmpty")}</p>
      ) : (
        <details className="group mt-3" open={run.request_messages.length <= 3}>
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg bg-page px-3 py-2 text-sm font-medium text-ink outline-none marker:hidden hover:bg-subtle focus-visible:ring-2 focus-visible:ring-brand/25 [&::-webkit-details-marker]:hidden">
            {t("chat.traceContextMessages", {
              count: run.request_messages.length,
            })}
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180"
            />
          </summary>
          <ol className="mt-2 divide-y divide-line rounded-lg border border-line">
            {run.request_messages.map((message, index) => {
              const content = message.content ?? "";
              const label =
                message.role === "system"
                  ? t(
                      content.startsWith("NEIRA trusted time context")
                        ? "chat.traceContextTime"
                        : "chat.traceContextSystem",
                    )
                  : message.role === "assistant"
                    ? t("chat.traceContextAssistant")
                    : message.role === "user" && index === currentUserIndex
                      ? t("chat.traceContextCurrentUser")
                      : message.role === "user"
                        ? t("chat.traceContextPreviousUser")
                        : t("chat.traceContextOther");
              const preview = Array.from(content)
                .slice(0, 160)
                .join("")
                .replace(/\s+/g, " ")
                .trim();
              const long = Array.from(content).length > 220;
              return (
                <li className="px-3 py-2.5" key={index}>
                  <p className="text-xs font-medium text-muted">
                    {index + 1}. {label}
                  </p>
                  {long ? (
                    <details className="mt-1 text-sm leading-5 text-ink">
                      <summary className="cursor-pointer break-words text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand">
                        {preview}…{" "}
                        <span className="text-xs text-brand">
                          {t("chat.traceContextExpand")}
                        </span>
                      </summary>
                      <p className="mt-2 whitespace-pre-wrap break-words">
                        {content}
                      </p>
                    </details>
                  ) : (
                    <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-5 text-ink">
                      {content}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </details>
      )}
    </section>
  );
}

export function AgentRunDetails({ run }: { run: AgentRunRead }) {
  const { t } = useTranslation("agents");
  const statusLabel = t(testRunStatusKey(run.status));
  const configuredModel = run.steps.find(
    (step) => step.kind === "context_build",
  )?.details.configured_model_id;
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-1 gap-3 rounded-xl bg-page p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted">{t("chat.modelLabel")}</dt>
          <dd className="mt-0.5 break-all">{run.model_id}</dd>
        </div>
        {typeof configuredModel === "string" &&
          configuredModel !== run.model_id && (
            <div>
              <dt className="text-muted">{t("chat.traceConfiguredModel")}</dt>
              <dd className="mt-0.5 break-all">{configuredModel}</dd>
            </div>
          )}
        <div>
          <dt className="text-muted">{t("chat.promptVersionLabel")}</dt>
          <dd className="mt-0.5">
            {t("detail.promptVersions.version", {
              number: run.prompt_version_number,
            })}
          </dd>
        </div>
        <div>
          <dt className="text-muted">{t("chat.traceStatusLabel")}</dt>
          <dd className="mt-0.5">{statusLabel}</dd>
        </div>
        {(run.prompt_tokens !== null || run.completion_tokens !== null) && (
          <div>
            <dt className="text-muted">{t("chat.traceTokensLabel")}</dt>
            <dd className="mt-0.5">
              {run.prompt_tokens ?? "—"} / {run.completion_tokens ?? "—"}
            </dd>
          </div>
        )}
      </dl>
      {run.time_context && <AgentRunTimeContext context={run.time_context} />}
      <section className="rounded-xl border border-line p-4">
        <h3 className="text-sm font-semibold">
          {t("modelConfiguration.parametersTitle")}
        </h3>
        {!Object.values(run.model_parameters).some(
          (value) => value != null,
        ) && (
          <p className="mt-2 text-xs text-muted">
            {t("modelConfiguration.defaultsUsed")}
          </p>
        )}
        <dl className="mt-3 space-y-2 text-xs">
          {Object.entries(run.model_parameters)
            .filter(([, value]) => value != null)
            .map(([name, value]) => (
              <div className="flex justify-between gap-3" key={name}>
                <dt className="text-muted">
                  {t(
                    `modelConfiguration.parameters.${name as keyof ModelParameters}`,
                  )}
                </dt>
                <dd className="tabular-nums">{value}</dd>
              </div>
            ))}
        </dl>
      </section>
      {Object.keys(run.variables).length > 0 && (
        <section className="rounded-xl border border-line p-4">
          <h3 className="text-sm font-semibold">{t("variables.runValues")}</h3>
          <dl className="mt-3 space-y-3 text-sm">
            {Object.entries(run.variables).map(([name, value]) => (
              <div key={name}>
                <dt className="text-xs font-medium text-muted">
                  <code>{`{{${name}}}`}</code>
                </dt>
                <dd className="mt-1 whitespace-pre-wrap break-words">
                  {value || t("variables.emptyValue")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {run.error_code && (
        <p className="rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger">
          {t(testRunErrorKey(run.error_code))}
          <span className="mt-1 block text-xs opacity-75">
            {t("chat.traceErrorCode", { code: run.error_code })}
          </span>
        </p>
      )}
      <RunContext key={run.id} run={run} />
      {run.steps.length === 0 ? (
        <p className="text-sm text-muted">{t("chat.traceEmpty")}</p>
      ) : (
        <ol className="space-y-2">
          {run.steps.map((step) => (
            <li className="rounded-xl border border-line p-3" key={step.id}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-medium">
                  {t("chat.traceStep", { number: step.step_index + 1 })}:{" "}
                  {t(
                    step.kind === "tool_call"
                      ? testRunToolKey(step.details.name)
                      : step.kind === "model_call" && run.time_context
                        ? "chat.stepAgentResponse"
                        : testRunStepKey(step.kind),
                  )}
                </span>
                <span className="text-muted">
                  {t(testRunStatusKey(step.status))}
                </span>
              </div>
              {step.kind === "tool_call" && (
                <AgentRunToolResult details={step.details} />
              )}
              {Object.keys(step.details).length > 0 && (
                <details className="mt-2 text-xs text-muted">
                  <summary className="cursor-pointer">
                    {t("chat.traceStepDetails")}
                  </summary>
                  <pre className="mt-2 max-h-64 overflow-auto rounded-lg bg-page p-3 whitespace-pre-wrap break-all text-ink">
                    {JSON.stringify(step.details, null, 2)}
                  </pre>
                </details>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
