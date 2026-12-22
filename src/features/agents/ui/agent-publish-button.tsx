import * as Dialog from "@radix-ui/react-dialog";
import { Check, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";

import { useAuth } from "@/features/auth";
import { Button } from "@/shared/ui/button";

import {
  agentsQueryKey,
  type AgentRead,
  type PromptVersionRead,
} from "../api/agents-api";
import type { AgentPublishRequest } from "../api/agent-live-api";
import { useAgentPublication } from "../model/use-agent-publication";
import { useAgentVariables } from "../model/use-agent-variables";
import { useAgentTools } from "../model/use-agent-tools";
import { useTestModels } from "../model/use-agent-test";
import { usePublishAgent } from "../model/use-publish-agent";
import { liveDate, liveErrorKey } from "./agent-live-labels";
import { modelDisplayTitle } from "./model-configuration";

export function AgentPublishButton({
  agent,
  workspaceId,
  version,
  dirty,
}: {
  agent: AgentRead;
  workspaceId: string;
  version: PromptVersionRead | undefined;
  dirty: boolean;
}) {
  const { t, i18n } = useTranslation("agentsLive");
  const { workspaces } = useAuth();
  const timezone = workspaces.find((item) => item.id === workspaceId)?.timezone;
  const queryClient = useQueryClient();
  const publication = useAgentPublication(workspaceId, agent.id);
  const variables = useAgentVariables(workspaceId, agent.id);
  const tools = useAgentTools(workspaceId, agent.id);
  const models = useTestModels(workspaceId);
  const publish = usePublishAgent(workspaceId, agent.id);
  const publishButton = useRef<HTMLButtonElement>(null);
  const [confirmation, setConfirmation] = useState<{
    request: AgentPublishRequest;
    version: number;
    model: string;
    modelId: string;
  } | null>(null);
  const loading =
    publication.isPending || variables.isPending || tools.isPending;
  const loadFailed = publication.isError || variables.isError || tools.isError;
  const configuredModel = models.data?.models.find(
    (model) => model.id === agent.model_id,
  );
  const modelTitle = modelDisplayTitle(
    agent.model_label ?? configuredModel?.label,
    agent.model_provider ?? configuredModel?.provider,
    agent.model_id,
  );
  const modelChanged =
    confirmation !== null && confirmation.modelId !== agent.model_id;

  function openConfirmation() {
    if (
      !version ||
      dirty ||
      !variables.data ||
      !tools.data ||
      !publication.isSuccess
    )
      return;
    publish.reset();
    setConfirmation({
      request: {
        prompt_version_id: version.id,
        expected_prompt_revision: version.revision,
        expected_model_revision: agent.model_config_revision,
        expected_tools_revision: tools.data.revision,
        expected_variable_revisions: Object.fromEntries(
          variables.data.map((row) => [row.id, row.revision]),
        ),
        expected_publication_number: publication.data?.number ?? 0,
      },
      version: version.version_number,
      model: modelTitle,
      modelId: agent.model_id,
    });
  }

  return (
    <>
      <span
        className="ml-auto"
        title={dirty ? t("saveBeforePublish") : undefined}
      >
        <Button
          aria-haspopup="dialog"
          disabled={
            dirty || !version || loading || loadFailed || publish.isPending
          }
          onClick={openConfirmation}
          ref={publishButton}
          size="sm"
        >
          <Upload aria-hidden="true" className="size-4" />
          {t(publication.data ? "republish" : "publish")}
        </Button>
      </span>
      {(dirty || publication.data || loadFailed) && (
        <div className="flex w-full min-w-0 flex-col items-end gap-2 text-right">
          {dirty && (
            <p className="text-xs text-muted-strong">
              {t("saveBeforePublish")}
            </p>
          )}
          {publication.data && (
            <p className="text-xs leading-5 text-muted-strong">
              <Check
                aria-hidden="true"
                className="mr-1.5 inline-block size-4 align-text-bottom text-success-ink"
              />
              {t("published", {
                date: liveDate(
                  publication.data.created_at,
                  i18n.resolvedLanguage ?? "ru",
                  timezone,
                ),
                version: publication.data.prompt_version_number,
              })}
            </p>
          )}
          {loadFailed && (
            <div className="text-xs text-danger" role="alert">
              <p>{t("loadError")}</p>
              <button
                className="mt-1 cursor-pointer underline focus-visible:outline-2 focus-visible:outline-brand"
                onClick={() =>
                  void queryClient.invalidateQueries({
                    queryKey: agentsQueryKey(workspaceId),
                  })
                }
                type="button"
              >
                {t("refresh")}
              </button>
            </div>
          )}
        </div>
      )}
      {confirmation && (
        <Dialog.Root
          open
          onOpenChange={(open) => {
            if (!open && !publish.isPending) setConfirmation(null);
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
            <Dialog.Content
              className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-surface p-5 text-ink outline-none sm:p-6"
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                publishButton.current?.focus();
              }}
            >
              <Dialog.Close
                aria-label={t("close")}
                disabled={publish.isPending}
                className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-lg text-muted-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50"
              >
                <X aria-hidden="true" className="size-5" />
              </Dialog.Close>
              <Dialog.Title className="pr-10 text-lg font-semibold">
                {t("publishTitle")}
              </Dialog.Title>
              <Dialog.Description className="mt-3 text-sm leading-6 text-muted-strong">
                {t("publishDescription", { version: confirmation.version })}
              </Dialog.Description>
              <p className="mt-3 text-sm font-medium">
                {t("publicationModel", { model: confirmation.model })}
              </p>
              {modelChanged && (
                <p className="mt-2 text-sm text-danger" role="alert">
                  {t("publishModelChanged", { model: modelTitle })}
                </p>
              )}
              <p className="mt-3 text-sm leading-6 text-muted-strong">
                {t("publishEffect")}
              </p>
              {!agent.is_active && (
                <p className="mt-3 rounded-xl bg-page p-3 text-sm leading-6 text-muted-strong">
                  {t("publishInactive")}
                </p>
              )}
              {publish.isError && (
                <div
                  className="mt-4 text-sm leading-6 text-danger"
                  role="alert"
                >
                  <p>{t(liveErrorKey(publish.error))}</p>
                  {liveErrorKey(publish.error) ===
                    "errors.revision_conflict" && (
                    <button
                      className="mt-2 cursor-pointer underline focus-visible:outline-2 focus-visible:outline-brand"
                      onClick={() => {
                        setConfirmation(null);
                        publish.reset();
                        void queryClient.invalidateQueries({
                          queryKey: agentsQueryKey(workspaceId),
                        });
                      }}
                      type="button"
                    >
                      {t("refresh")}
                    </button>
                  )}
                </div>
              )}
              <div className="mt-6 flex justify-end">
                <Button
                  disabled={publish.isPending || modelChanged}
                  onClick={async () => {
                    if (modelChanged) return;
                    try {
                      await publish.mutateAsync(confirmation.request);
                      setConfirmation(null);
                    } catch {
                      /* Keep the reviewed selection and error visible. */
                    }
                  }}
                >
                  {t(publish.isPending ? "publishing" : "publish")}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </>
  );
}
