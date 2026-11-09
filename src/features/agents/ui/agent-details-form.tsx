import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { isRevisionConflict } from "@/shared/api/revision-conflict";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import type { AgentRead } from "../api/agents-api";
import { useUpdateAgentDetails } from "../model/use-update-agent-details";

export function AgentDetailsForm({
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
  const id = useId();
  const update = useUpdateAgentDetails(workspaceId, agent.id);
  const [draft, setDraft] = useState<{
    name: string;
    description: string;
    revision: number;
  } | null>(null);
  const [reloading, setReloading] = useState(false);
  const [reloadFailed, setReloadFailed] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef(false);
  const value = draft ?? {
    name: agent.name,
    description: agent.description,
    revision: agent.details_revision,
  };
  const conflict =
    (update.isError && isRevisionConflict(update.error)) ||
    value.revision !== agent.details_revision;
  const changed =
    value.name.trim() !== agent.name ||
    value.description.trim() !== agent.description;
  const nameValid =
    value.name.trim().length > 0 &&
    value.name.trim().length <= 120 &&
    !value.name.includes("\0");
  const descriptionValid =
    value.description.trim().length <= 2000 &&
    !value.description.includes("\0");
  const pending = update.isPending || reloading;
  useLayoutEffect(() => {
    if (restoreFocus.current && !reloading && !conflict) {
      nameRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [reloading, conflict]);
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <h2 className="text-base font-semibold" id={`${id}-title`}>
        {t("detail.settingsTitle")}
      </h2>
      <p className="mt-1 text-sm text-muted-strong">
        {t("detail.settingsHint")}
      </p>
      <form
        className="mt-6 space-y-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (
            !canManage ||
            pending ||
            conflict ||
            !changed ||
            !nameValid ||
            !descriptionValid
          )
            return;
          void update
            .mutateAsync({
              name: value.name,
              description: value.description,
              expected_revision: value.revision,
            })
            .then(() => setDraft(null))
            .catch(() => undefined);
        }}
      >
        <div>
          <label
            className="mb-2 block text-sm font-medium"
            htmlFor={`${id}-name`}
          >
            {t("detail.name")}
          </label>
          <Input
            aria-invalid={!nameValid}
            aria-describedby={!nameValid ? `${id}-name-error` : undefined}
            id={`${id}-name`}
            maxLength={120}
            readOnly={!canManage || pending || conflict}
            ref={nameRef}
            value={value.name}
            onChange={(event) => {
              setDraft({ ...value, name: event.target.value });
              if (update.isError && !conflict) update.reset();
            }}
          />
          {!nameValid && (
            <p className="mt-1 text-xs text-danger" id={`${id}-name-error`}>
              {t("detailsForm.nameError")}
            </p>
          )}
        </div>
        <div>
          <label
            className="mb-2 block text-sm font-medium"
            htmlFor={`${id}-description`}
          >
            {t("detail.description")}
          </label>
          <textarea
            aria-invalid={!descriptionValid}
            aria-describedby={
              !descriptionValid ? `${id}-description-error` : undefined
            }
            className="min-h-28 w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-6 text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 aria-invalid:border-danger"
            id={`${id}-description`}
            maxLength={2000}
            readOnly={!canManage || pending || conflict}
            value={value.description}
            onChange={(event) => {
              setDraft({ ...value, description: event.target.value });
              if (update.isError && !conflict) update.reset();
            }}
          />
          {!descriptionValid && (
            <p
              className="mt-1 text-xs text-danger"
              id={`${id}-description-error`}
            >
              {t("detailsForm.descriptionError")}
            </p>
          )}
        </div>
        {(update.isError || conflict || reloadFailed) && (
          <div role="alert">
            <p className="text-sm leading-6 text-danger">
              {t(
                reloadFailed
                  ? "detail.loadError"
                  : conflict
                    ? "detailsForm.conflict"
                    : "detailsForm.saveError",
              )}
            </p>
            {conflict && (
              <Button
                className="mt-2"
                disabled={pending}
                size="sm"
                variant="outline"
                onClick={() => {
                  setReloading(true);
                  setReloadFailed(false);
                  void onReload()
                    .then(() => {
                      setDraft(null);
                      update.reset();
                      restoreFocus.current = true;
                    })
                    .catch(() => setReloadFailed(true))
                    .finally(() => setReloading(false));
                }}
              >
                {t(reloading ? "replySettings.loading" : "detailsForm.reload")}
              </Button>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-xs text-muted-strong">
            {update.isSuccess && !changed ? t("detailsForm.saved") : ""}
          </p>
          {canManage && (
            <Button
              aria-disabled={
                pending ||
                conflict ||
                !changed ||
                !nameValid ||
                !descriptionValid
              }
              className="aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
              type="submit"
            >
              {t(pending ? "replySettings.saving" : "detailsForm.save")}
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
