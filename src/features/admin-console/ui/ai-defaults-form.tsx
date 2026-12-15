import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import { isAIConflict } from "../api/ai-admin-errors";
import type { AIModel, AISettings } from "../api/ai-settings-api";
import { isSelectableModel } from "../model/model-eligibility";
import { useSaveAISettings } from "../model/use-save-ai-settings";
import {
  formAgentDefaults,
  formJudge,
  showInvalidField,
} from "./ai-form-values";
import { AIOperationError } from "./ai-operation-error";
import {
  SettingBoolean,
  SettingField,
  SettingModel,
  SettingNumber,
} from "./ai-settings-fields";
import { JudgeModelField } from "./judge-model-field";

type Scope = "agent_defaults" | "judge";

function displayPercent(value: number) {
  return Number((value * 100).toPrecision(13));
}

function AgentFields({
  values,
  models,
}: {
  values: AISettings["agent_defaults"];
  models: AIModel[];
}) {
  const { t } = useTranslation("adminConsole");
  const available = models.filter(isSelectableModel);

  return (
    <div className="@container space-y-4">
      <div className="grid gap-4 @lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @lg:gap-x-5">
        <SettingModel
          defaultValue={values.default_model_id}
          hint={t("ai.defaultModelHint")}
          label={t("ai.defaultModel")}
          models={available}
          name="default_model_id"
          required
        />
        <SettingNumber
          defaultValue={values.history_messages}
          hint={t("ai.historyMessagesHint")}
          label={t("ai.historyMessages")}
          max={10000}
          min={0}
          name="history_messages"
          required
          step={1}
        />
      </div>
      <SettingField
        hint={t("ai.defaultSystemPromptHint")}
        label={t("ai.defaultSystemPrompt")}
      >
        {(field) => (
          <textarea
            {...field}
            className="min-h-28 w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-6 text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-70"
            defaultValue={values.default_system_prompt}
            name="default_system_prompt"
          />
        )}
      </SettingField>
    </div>
  );
}

function JudgeFields({
  values,
  models,
}: {
  values: AISettings["judge"];
  models: AIModel[];
}) {
  const { t } = useTranslation("adminConsole");

  return (
    <>
      <JudgeModelField initialModelId={values.model_id} models={models} />
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold">
          {t("ai.judgeDecision")}
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <SettingNumber
            defaultValue={displayPercent(values.min_probability)}
            hint={t("ai.probabilityHint")}
            label={t("ai.probability")}
            max={100}
            min={0}
            name="min_probability"
            required
            step="any"
          />
          <SettingNumber
            defaultValue={displayPercent(values.min_margin)}
            hint={t("ai.marginHint")}
            label={t("ai.margin")}
            max={100}
            min={0}
            name="min_margin"
            required
            step="any"
          />
        </div>
      </fieldset>
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold">
          {t("ai.judgeContext")}
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <SettingNumber
            defaultValue={values.history_messages}
            hint={t("ai.judgeHistoryHint")}
            label={t("ai.historyMessages")}
            max={10000}
            min={0}
            name="judge_history_messages"
            required
            step={1}
          />
          <SettingNumber
            defaultValue={values.max_input_tokens}
            hint={t("ai.judgeInputHint")}
            label={t("ai.inputTokens")}
            max={2147483647}
            min={1}
            name="judge_max_input_tokens"
            placeholder={t("ai.modelLimit")}
            step={1}
          />
        </div>
      </fieldset>
      <details className="rounded-xl bg-subtle px-4 py-3">
        <summary className="cursor-pointer rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand">
          {t("ai.routing")}
        </summary>
        <p className="mt-3 text-sm leading-5 text-muted">
          {t("ai.routingHint")}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SettingField
            label={t("ai.allowedRoutes")}
            hint={t("ai.allowedRoutesHint")}
          >
            {(field) => (
              <Input
                className="min-h-10 px-3"
                {...field}
                defaultValue={values.provider?.only?.join(", ")}
                name="judge_only"
                placeholder={t("ai.anyRoute")}
              />
            )}
          </SettingField>
          <SettingField
            label={t("ai.preferredRoutes")}
            hint={t("ai.preferredRoutesHint")}
          >
            {(field) => (
              <Input
                className="min-h-10 px-3"
                {...field}
                defaultValue={values.provider?.order?.join(", ")}
                name="judge_order"
                placeholder={t("ai.autoRouteOrder")}
              />
            )}
          </SettingField>
          <SettingBoolean
            allowLabel={t("ai.routeAllow")}
            defaultValue={values.provider?.allow_fallbacks}
            denyLabel={t("ai.routeDeny")}
            hint={t("ai.allowFallbacksHint")}
            label={t("ai.allowFallbacks")}
            name="judge_allow_fallbacks"
          />
          <SettingBoolean
            allowLabel={t("ai.requireZdr")}
            defaultValue={values.provider?.zdr}
            denyLabel={t("ai.noExtraZdrRequirement")}
            hint={t("ai.zeroDataRetentionHint")}
            label={t("ai.zeroDataRetention")}
            name="judge_zdr"
          />
        </div>
      </details>
    </>
  );
}

export function AIDefaultsForm({
  scope,
  userId,
  settings,
  models,
  onReload,
  embedded = false,
}: {
  scope: Scope;
  userId: string;
  settings: AISettings;
  models: AIModel[];
  onReload: () => Promise<AISettings | undefined>;
  embedded?: boolean;
}) {
  const { t } = useTranslation("adminConsole");
  const mutation = useSaveAISettings(userId);
  const [base, setBase] = useState(settings);
  const [dirty, setDirty] = useState(false);
  const [reloading, setReloading] = useState(false);
  const scopeChanged =
    JSON.stringify(base[scope]) !== JSON.stringify(settings[scope]);
  const conflict = dirty && (scopeChanged || isAIConflict(mutation.error));
  const values = dirty ? base : settings;
  const isAgentDefaults = scope === "agent_defaults";
  const Panel = embedded ? "div" : Card;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || conflict || mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    try {
      const saved = await mutation.mutateAsync({
        expected_revision: settings.revision,
        agent_defaults: isAgentDefaults
          ? formAgentDefaults(form, values.agent_defaults)
          : settings.agent_defaults,
        judge:
          scope === "judge" ? formJudge(form, values.judge) : settings.judge,
      });
      setBase(saved);
      setDirty(false);
    } catch {
      // The mutation retains the error and the form retains the entered values.
    }
  }

  async function reload() {
    setReloading(true);
    try {
      const fresh = await onReload();
      if (fresh) {
        if (JSON.stringify(base[scope]) !== JSON.stringify(fresh[scope])) {
          setBase(fresh);
          setDirty(false);
        }
        mutation.reset();
      }
    } finally {
      setReloading(false);
    }
  }

  const actions = (
    <div
      className={`flex flex-wrap items-center gap-3 ${isAgentDefaults ? "justify-start" : "justify-between"}`}
    >
      <div className={isAgentDefaults ? "order-last" : undefined}>
        {conflict ? (
          <p className="text-sm text-danger" role="alert">
            {t(scopeChanged ? "ai.settingsConflict" : "ai.conflict")}
          </p>
        ) : (
          <AIOperationError error={mutation.error} />
        )}
        {mutation.isSuccess && !dirty && (
          <p className="text-sm text-success-ink" role="status">
            {t("ai.saved")}
          </p>
        )}
      </div>
      {conflict ? (
        <Button
          disabled={reloading}
          onClick={() => void reload()}
          variant="outline"
        >
          {t(
            reloading
              ? "ai.loading"
              : scopeChanged
                ? "ai.loadSavedSettings"
                : "ai.refresh",
          )}
        </Button>
      ) : (
        <Button disabled={!dirty || mutation.isPending} type="submit">
          {t(mutation.isPending ? "ai.saving" : "ai.save")}
        </Button>
      )}
    </div>
  );

  return (
    <form
      aria-busy={mutation.isPending || reloading}
      className="space-y-4"
      key={values.revision}
      onChange={() => {
        if (!dirty) setBase(settings);
        if (mutation.isSuccess) mutation.reset();
        setDirty(true);
      }}
      onInvalid={showInvalidField}
      onSubmit={(event) => void submit(event)}
    >
      <Panel className={embedded ? undefined : "p-5 sm:p-6"}>
        {!embedded && (
          <>
            <h2 className="text-xl font-semibold">
              {t(isAgentDefaults ? "ai.agentDefaults" : "ai.judge")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              {t(isAgentDefaults ? "ai.agentDefaultsHint" : "ai.judgeHint")}
            </p>
          </>
        )}
        <fieldset
          className={embedded ? "space-y-6" : "mt-6 space-y-6"}
          disabled={mutation.isPending || reloading}
        >
          {isAgentDefaults ? (
            <AgentFields models={models} values={values.agent_defaults} />
          ) : (
            <JudgeFields models={models} values={values.judge} />
          )}
        </fieldset>
        {isAgentDefaults && <div className="mt-4">{actions}</div>}
      </Panel>
      {!isAgentDefaults && actions}
    </form>
  );
}
