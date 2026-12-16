import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import type { AIModel } from "../api/ai-settings-api";
import { isSelectableModel } from "../model/model-eligibility";
import { useReplaceAIModel } from "../model/use-replace-ai-model";
import { isAIConflict } from "../api/ai-admin-errors";
import { AIOperationError } from "./ai-operation-error";
import { SettingModel } from "./ai-settings-fields";

export function AIModelReplacement({
  initialSource,
  models,
  revision,
  embedded = false,
  userId,
}: {
  initialSource: string;
  models: AIModel[];
  revision: number;
  embedded?: boolean;
  userId: string;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const { preview, apply } = useReplaceAIModel(userId);
  const [source, setSource] = useState(initialSource);
  const [target, setTarget] = useState("");
  const targetModels = models.filter(
    (model) => model.id !== source && isSelectableModel(model),
  );
  const result = preview.data;
  const stale = Boolean(
    result && (result.revision < revision || isAIConflict(apply.error)),
  );
  const busy = preview.isPending || apply.isPending;
  const numbers = new Intl.NumberFormat(i18n.resolvedLanguage);
  const Panel = embedded ? "div" : Card;

  function resetResult() {
    preview.reset();
    apply.reset();
  }

  return (
    <Panel className={embedded ? "space-y-5" : "space-y-5 p-5 sm:p-6"}>
      <div>
        {!embedded && (
          <h2 className="text-xl font-semibold">{t("ai.replacement")}</h2>
        )}
        <p
          className={`${embedded ? "" : "mt-1 "}max-w-3xl text-sm leading-6 text-muted`}
        >
          {t("ai.replacementHint")}
        </p>
      </div>
      <form
        aria-busy={busy}
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!source || !target || busy) return;
          apply.reset();
          preview.mutate({ source_model_id: source, target_model_id: target });
        }}
      >
        <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
          <SettingModel
            disabled={busy}
            hint={t("ai.replacementSourceHint")}
            label={t("ai.sourceModel")}
            models={models}
            onValueChange={(nextSource) => {
              setSource(nextSource);
              if (nextSource === target) setTarget("");
              resetResult();
            }}
            required
            value={source}
          />
          <SettingModel
            disabled={busy}
            hint={t("ai.replacementTargetHint")}
            label={t("ai.targetModel")}
            models={targetModels}
            onValueChange={(nextTarget) => {
              setTarget(nextTarget);
              resetResult();
            }}
            required
            value={target}
          />
        </div>
        <Button
          disabled={
            busy ||
            !source ||
            !targetModels.some((model) => model.id === target)
          }
          type="submit"
        >
          {t(preview.isPending ? "ai.previewing" : "ai.preview")}
        </Button>
      </form>
      <AIOperationError error={preview.error} />
      {result && !apply.isSuccess && (
        <section
          className="space-y-3 rounded-xl border border-line bg-page p-4"
          aria-label={t("ai.previewHeading")}
        >
          <h3 className="text-sm font-semibold">{t("ai.previewHeading")}</h3>
          <dl className="grid gap-3 sm:grid-cols-3">
            {(
              [
                ["agentCount", result.agents],
                ["publicationCount", result.publications],
                ["sessionCount", result.test_sessions],
              ] as const
            ).map(([label, count]) => (
              <div key={label}>
                <dt className="text-sm text-muted">{t(`ai.${label}`)}</dt>
                <dd className="mt-0.5 text-xl font-semibold tabular-nums">
                  {numbers.format(count)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="max-w-3xl text-sm leading-6 text-muted">
            {t("ai.replacementEffect")}
          </p>
          {stale ? (
            <p className="text-sm text-danger" role="alert">
              {t("ai.conflict")}
            </p>
          ) : (
            <AIOperationError error={apply.error} />
          )}
          <Button
            disabled={busy || stale}
            onClick={() =>
              apply.mutate({
                source_model_id: result.source_model_id,
                target_model_id: result.target_model_id,
                expected_revision: result.revision,
              })
            }
          >
            {t(
              apply.isPending
                ? "ai.applyingReplacement"
                : "ai.confirmReplacement",
            )}
          </Button>
        </section>
      )}
      {apply.isSuccess && (
        <p
          className="rounded-xl bg-success-soft p-3 text-sm text-success-ink"
          role="status"
        >
          {t("ai.replacementApplied", {
            source: apply.data.source_model_id,
            target: apply.data.target_model_id,
          })}
        </p>
      )}
    </Panel>
  );
}
