import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { SideDrawer } from "@/shared/ui/side-drawer";
import { Switch } from "@/shared/ui/switch";

import { isAIConflict } from "../api/ai-admin-errors";
import type { AIModel } from "../api/ai-settings-api";
import {
  isAvailableReplyModel,
  supportsAgentReplies,
} from "../model/model-eligibility";
import { useSaveAIModel } from "../model/use-save-ai-model";
import {
  formContext,
  formModelParameters,
  showInvalidField,
} from "./ai-form-values";
import {
  ModelHistorySetting,
  ModelSettingsFields,
  type VisibleParameter,
} from "./ai-model-settings-fields";
import { AIOperationError } from "./ai-operation-error";
import { SettingField, SettingModel } from "./ai-settings-fields";
import { AITokenPrices } from "./ai-token-prices";

const defaultVisibleParameters = ["temperature", "top_p", "top_k"] as const;

export function AIModelEditor({
  model,
  models,
  defaultHistoryMessages,
  revision,
  userId,
  onClose,
}: {
  model: AIModel;
  models: AIModel[];
  defaultHistoryMessages: number;
  revision: number;
  userId: string;
  onClose: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  const [enabled, setEnabled] = useState(model.enabled);
  const [dirty, setDirty] = useState(false);
  const [displayName, setDisplayName] = useState(model.display_name ?? "");
  const [displayProvider, setDisplayProvider] = useState(
    model.display_provider ?? "",
  );
  const initialFallbackId = model.fallback_model_id ?? "";
  const [fallbackId, setFallbackId] = useState(initialFallbackId);
  const [visibilityOverrides, setVisibilityOverrides] =
    useState<VisibleParameter[]>();
  const visibleParameters =
    visibilityOverrides ??
    model.user_visible_parameters ??
    defaultVisibleParameters.filter((name) =>
      model.supported_parameters.includes(name),
    );
  const update = useSaveAIModel(userId);
  const formId = useId();
  const enableHintId = useId();
  const supportsNewSelection = isAvailableReplyModel(model);
  const canConfigureFallback =
    supportsAgentReplies(model) || Boolean(initialFallbackId);
  const fallbackModels = models.filter(
    (candidate) =>
      candidate.id !== model.id && isAvailableReplyModel(candidate),
  );
  const conflict = isAIConflict(update.error);
  const preventSave =
    update.isPending || conflict || Boolean(model.replacement_model_id);
  const defaultName = model.default_display_name ?? model.label;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || preventSave) return;
    const form = new FormData(event.currentTarget);
    try {
      await update.mutateAsync({
        id: model.id,
        input: {
          expected_revision: revision,
          enabled,
          display_name: displayName.trim() || null,
          display_provider: displayProvider.trim() || null,
          ...(fallbackId === initialFallbackId
            ? {}
            : { fallback_model_id: fallbackId || null }),
          ...(visibilityOverrides === undefined
            ? {}
            : { user_visible_parameters: visibilityOverrides }),
          ...formContext(form),
          model_parameters: formModelParameters(form, model.model_parameters),
        },
      });
      onClose();
    } catch {
      // The mutation retains the error and the form retains the entered values.
    }
  }

  return (
    <SideDrawer
      busy={update.isPending}
      closeLabel={t("ai.close")}
      description={model.id}
      footer={
        <div className="space-y-3">
          <AIOperationError error={update.error} />
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              disabled={update.isPending}
              onClick={onClose}
              variant="outline"
            >
              {t("ai.cancel")}
            </Button>
            <Button
              disabled={!dirty || preventSave}
              form={formId}
              type="submit"
            >
              {t(update.isPending ? "ai.saving" : "ai.save")}
            </Button>
          </div>
        </div>
      }
      onClose={onClose}
      title={model.effective_label ?? model.label}
      wide
    >
      <form
        className="space-y-5"
        id={formId}
        onChange={() => setDirty(true)}
        onInvalid={showInvalidField}
        onSubmit={(event) => void submit(event)}
      >
        {model.replacement_model_id ? (
          <p className="text-sm text-muted">
            {t("ai.replaced", { target: model.replacement_model_id })}
          </p>
        ) : (
          <>
            <div className="flex items-start gap-3 rounded-xl bg-subtle p-4">
              <Switch
                aria-describedby={enableHintId}
                checked={enabled}
                disabled={preventSave || (!supportsNewSelection && !enabled)}
                label={t("ai.enableModel")}
                onCheckedChange={(checked) => {
                  setEnabled(checked);
                  setDirty(true);
                }}
              />
              <div>
                <h3 className="text-sm font-medium">{t("ai.enableModel")}</h3>
                <p
                  className="mt-1 text-xs leading-5 text-muted"
                  id={enableHintId}
                >
                  {t(
                    !model.available
                      ? "ai.unavailable"
                      : supportsNewSelection
                        ? "ai.enableModelHint"
                        : "ai.toolsRequired",
                  )}
                </p>
              </div>
            </div>
            {canConfigureFallback && (
              <SettingModel
                disabled={preventSave}
                emptyLabel={t("ai.noFallbackModel")}
                hint={t("ai.fallbackModelHint")}
                label={t("ai.fallbackModel")}
                models={fallbackModels}
                onValueChange={(id) => {
                  setFallbackId(id);
                  setDirty(true);
                }}
                value={fallbackId}
              />
            )}
            <fieldset className="space-y-4" disabled={preventSave}>
              <legend className="text-sm font-semibold">
                {t("ai.userPresentation")}
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <SettingField
                  label={t("ai.displayName")}
                  hint={t("ai.displayNameHint")}
                >
                  {(field) => (
                    <Input
                      className="min-h-10 px-3"
                      {...field}
                      maxLength={160}
                      name="display_name"
                      onChange={(event) =>
                        setDisplayName(event.currentTarget.value)
                      }
                      placeholder={defaultName}
                      value={displayName}
                    />
                  )}
                </SettingField>
                <SettingField
                  label={t("ai.displayProvider")}
                  hint={t("ai.displayProviderHint")}
                >
                  {(field) => (
                    <Input
                      className="min-h-10 px-3"
                      {...field}
                      maxLength={80}
                      name="display_provider"
                      onChange={(event) =>
                        setDisplayProvider(event.currentTarget.value)
                      }
                      placeholder={model.provider}
                      value={displayProvider}
                    />
                  )}
                </SettingField>
              </div>
              <div className="rounded-xl bg-subtle p-4">
                <p className="text-xs font-medium text-muted">
                  {t("ai.userPreview")}
                </p>
                <p className="mt-1 font-medium break-words">
                  {displayName.trim() || defaultName}
                </p>
                <p className="mt-1 text-sm break-words text-muted">
                  {displayProvider.trim() || model.provider}
                </p>
              </div>
            </fieldset>
            <fieldset className="space-y-2" disabled={preventSave}>
              <legend className="text-sm font-semibold">
                {t("ai.messageContext")}
              </legend>
              <ModelHistorySetting
                defaultHistoryMessages={defaultHistoryMessages}
                disabled={preventSave}
                model={model}
                onEdit={() => setDirty(true)}
              />
            </fieldset>
            <ModelSettingsFields
              disabled={preventSave}
              model={model}
              onEdit={() => setDirty(true)}
              onVisibilityChange={(name, checked) => {
                const next = new Set(visibleParameters);
                if (checked) next.add(name);
                else next.delete(name);
                setVisibilityOverrides([...next]);
                setDirty(true);
              }}
              visibleParameters={visibleParameters}
            />
          </>
        )}
        <details className="rounded-xl bg-subtle px-4 py-3">
          <summary className="cursor-pointer rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand">
            {t("ai.sourceModelDetails")}
          </summary>
          <div className="mt-4 space-y-4">
            <p className="text-sm break-words text-muted">
              {t("ai.sourceLabel", {
                label: model.label,
                provider: model.provider,
              })}
            </p>
            <dl className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  ["providerContext", model.context_length],
                  ["providerInput", model.max_prompt_tokens],
                  ["providerOutput", model.max_completion_tokens],
                ] as const
              ).map(([label, count]) => (
                <div key={label}>
                  <dt className="text-xs text-muted">{t(`ai.${label}`)}</dt>
                  <dd className="mt-1 text-sm font-medium tabular-nums">
                    {count == null
                      ? t("ai.unknown")
                      : t("ai.tokens", { count })}
                  </dd>
                </div>
              ))}
            </dl>
            <AITokenPrices details model={model} />
            {model.supported_parameters.length > 0 && (
              <p className="text-xs leading-5 wrap-anywhere text-muted">
                {t("ai.supportedParameters")} ·{" "}
                {model.supported_parameters.join(", ")}
              </p>
            )}
          </div>
        </details>
      </form>
    </SideDrawer>
  );
}
