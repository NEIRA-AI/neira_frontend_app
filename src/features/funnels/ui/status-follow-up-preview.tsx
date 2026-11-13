import { MessageCircleMore, Plus, Trash2 } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import { StatusEditorFooter } from "./status-editor-footer";

type FollowUpStep = {
  id: string;
  delay: string;
  unit: string;
  mode: string;
  prompt: string;
  text: string;
};

function FollowUpStepFields({
  step,
  position,
  onChange,
  onRemove,
}: {
  step: FollowUpStep;
  position: number;
  onChange: (fields: Partial<Omit<FollowUpStep, "id">>) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const fixedText = step.mode === "text";
  return (
    <li className="rounded-xl border border-line p-3.5 sm:p-4">
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold">
          {t("followUpStep", { position })}
        </h4>
        <Button
          aria-label={t("followUpRemoveStep", { position })}
          className="size-8 min-h-8 p-0 text-muted hover:text-danger"
          onClick={onRemove}
          size="sm"
          variant="ghost"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </Button>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-1.5">
          <label className="text-sm font-medium" htmlFor={`${id}-delay`}>
            {t("followUpDelay")}
          </label>
          <div className="flex flex-wrap gap-2">
            <Input
              className="min-h-10 w-20 px-3 tabular-nums"
              id={`${id}-delay`}
              min={1}
              onChange={(event) => onChange({ delay: event.target.value })}
              type="number"
              value={step.delay}
            />
            <Select
              ariaLabel={t("followUpUnit")}
              className="min-w-0"
              onValueChange={(unit) => onChange({ unit })}
              options={[
                { value: "minutes", label: t("followUpMinutes") },
                { value: "hours", label: t("followUpHours") },
                { value: "days", label: t("followUpDays") },
              ]}
              value={step.unit}
            />
          </div>
        </div>
        <div className="grid max-w-full gap-1.5">
          <label className="text-sm font-medium" htmlFor={`${id}-mode`}>
            {t("followUpMessageType")}
          </label>
          <Select
            ariaLabel={t("followUpMessageType")}
            className="min-w-0"
            id={`${id}-mode`}
            onValueChange={(mode) => onChange({ mode })}
            options={[
              { value: "prompt", label: t("followUpGenerate") },
              { value: "text", label: t("followUpFixedText") },
            ]}
            value={step.mode}
          />
        </div>
      </div>
      <p className="mt-2 text-xs leading-5 text-ink-70">
        {t(position === 1 ? "followUpAfterAgent" : "followUpAfterPrevious")}
      </p>
      <div className="mt-3.5 grid gap-1.5">
        <label className="text-sm font-medium" htmlFor={`${id}-message`}>
          {t(fixedText ? "followUpMessageText" : "followUpInstructions")}
        </label>
        <textarea
          className="block w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-6 text-ink outline-none placeholder:text-ink-70 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15"
          id={`${id}-message`}
          onChange={(event) =>
            onChange(
              fixedText
                ? { text: event.target.value }
                : { prompt: event.target.value },
            )
          }
          placeholder={t(
            fixedText ? "followUpTextPlaceholder" : "followUpPromptPlaceholder",
          )}
          rows={3}
          value={fixedText ? step.text : step.prompt}
        />
      </div>
    </li>
  );
}

export function StatusFollowUpPreview() {
  const { t } = useTranslation("funnels");
  const [steps, setSteps] = useState<FollowUpStep[]>([]);

  function addStep() {
    const step = {
      id: crypto.randomUUID(),
      delay: "30",
      unit: "minutes",
      mode: "prompt",
      prompt: "",
      text: "",
    };
    setSteps((current) => [...current, step]);
  }

  return (
    <>
      <div className="px-4 pt-3 pb-5 sm:px-6">
        {steps.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-brand-20 bg-subtle/25 px-4 py-10 text-center sm:py-12">
            <span className="mb-3 grid size-12 place-items-center rounded-full bg-brand-soft text-brand-strong">
              <MessageCircleMore aria-hidden="true" className="size-6" />
            </span>
            <h3 className="text-base font-semibold">{t("followUpEmpty")}</h3>
            <p className="mt-1.5 max-w-sm text-sm leading-5 text-ink-70">
              {t("followUpEmptyHelp")}
            </p>
            <Button className="mt-4" onClick={addStep}>
              <Plus aria-hidden="true" className="size-4" />
              {t("followUpConfigure")}
            </Button>
          </div>
        ) : (
          <div className="grid gap-3.5">
            <h3 className="text-sm font-semibold">{t("followUpSequence")}</h3>
            <ol className="grid gap-2.5">
              {steps.map((step, index) => (
                <FollowUpStepFields
                  key={step.id}
                  onChange={(fields) =>
                    setSteps((current) =>
                      current.map((item) =>
                        item.id === step.id ? { ...item, ...fields } : item,
                      ),
                    )
                  }
                  onRemove={() =>
                    setSteps((current) =>
                      current.filter((item) => item.id !== step.id),
                    )
                  }
                  position={index + 1}
                  step={step}
                />
              ))}
            </ol>
            <Button
              className="justify-self-start"
              onClick={addStep}
              variant="outline"
            >
              <Plus aria-hidden="true" className="size-4" />
              {t("followUpAddStep")}
            </Button>
          </div>
        )}
      </div>
      <StatusEditorFooter
        dirty={steps.length > 0}
        onCancel={() => setSteps([])}
        preview
      />
    </>
  );
}
