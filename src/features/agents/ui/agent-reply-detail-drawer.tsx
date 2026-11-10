import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { messageConversationPath } from "@/shared/config/routes";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { SideDrawer } from "@/shared/ui/side-drawer";

import { useAgentReplyDetail } from "../model/use-agent-reply-detail";
import { useRetryAgentReply } from "../model/use-retry-agent-reply";
import { useCancelAgentReply } from "../model/use-cancel-agent-reply";
import { liveDate, liveErrorKey } from "./agent-live-labels";
import { AgentLiveConfirmDialog } from "./agent-live-confirm-dialog";
import { AgentRunDetails } from "./agent-run-details";
import { InquiryClassificationDetails } from "./inquiry-classification-details";

export function AgentReplyDetailDrawer({
  agentId,
  workspaceId,
  replyId,
  timezone,
  onClose,
}: {
  agentId: string;
  workspaceId: string;
  replyId: string;
  timezone?: string;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("agentsLive");
  const detail = useAgentReplyDetail(workspaceId, agentId, replyId);
  const retry = useRetryAgentReply(workspaceId, agentId);
  const cancel = useCancelAgentReply(workspaceId, agentId);
  const [confirmation, setConfirmation] = useState<"retry" | "cancel" | null>(
    null,
  );
  const job = detail.data;
  const sourceMessages = job?.source_messages ?? [];
  const busy = retry.isPending || cancel.isPending;

  async function performRetry(acknowledgeDuplicateRisk = false) {
    try {
      await retry.mutateAsync({
        replyId,
        acknowledgeDuplicateRisk,
        useCurrentPublication: !job?.answer,
      });
      setConfirmation(null);
    } catch {
      /* Keep the error available for a deliberate retry. */
    }
  }

  return (
    <SideDrawer
      title={t("details")}
      description={t("detailsHint")}
      closeLabel={t("close")}
      onClose={onClose}
      busy={busy}
      footer={
        job && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button asChild size="sm" variant="outline">
              <Link to={messageConversationPath(job.conversation_id)}>
                {t("openConversation")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            {(job.status === "failed" || job.status === "uncertain") && (
              <Button
                disabled={busy}
                size="sm"
                onClick={() => {
                  retry.reset();
                  if (job.status === "uncertain") setConfirmation("retry");
                  else void performRetry();
                }}
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                {t(
                  job.status === "uncertain" ? "retryUncertain" : "retryReply",
                )}
              </Button>
            )}
          </div>
        )
      }
    >
      {detail.isPending && (
        <p className="text-sm text-muted-strong" role="status">
          {t("loading")}
        </p>
      )}
      {detail.isError && (
        <div role="alert">
          <p className="text-sm text-danger">{t("loadError")}</p>
          <Button
            className="mt-3"
            onClick={() => void detail.refetch()}
            size="sm"
            variant="outline"
          >
            {t("retry")}
          </Button>
        </div>
      )}
      {job && (
        <div className="space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="min-w-0 break-words text-sm font-semibold">
                {job.contact_name || t("client")}
              </p>
              <Badge
                tone={
                  job.status === "completed"
                    ? "success"
                    : job.status === "failed" || job.status === "uncertain"
                      ? "warning"
                      : "neutral"
                }
              >
                {t(
                  job.last_error_code === "outside_working_hours"
                    ? "waitingForWorkingHours"
                    : job.is_buffering
                      ? "collecting"
                      : `status.${job.status}`,
                )}
              </Badge>
            </div>
            {sourceMessages.length > 1 ? (
              <div className="mt-4">
                <h3 className="text-sm font-medium">
                  {t("sourceMessages", { count: job.source_message_count })}
                </h3>
                <ol className="mt-2 divide-y divide-line">
                  {sourceMessages.map((message) => (
                    <li
                      className="py-3 whitespace-pre-wrap break-words text-sm leading-6"
                      key={message.id}
                    >
                      {message.text || t("attachment")}
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6">
                {job.source_text || t("attachment")}
              </p>
            )}
            <p className="mt-3 text-xs leading-5 text-muted-strong">
              {liveDate(
                job.created_at,
                i18n.resolvedLanguage ?? "ru",
                timezone,
              )}{" "}
              · {t("publicationNumber", { number: job.publication_number })} ·{" "}
              {t("attempts", { count: job.attempt_count })}
            </p>
          </div>
          {job.last_error_code &&
            job.last_error_code !== "outside_working_hours" && (
              <p
                className={
                  job.last_error_code === "operator_replied"
                    ? "text-sm leading-6 text-muted-strong"
                    : "rounded-xl bg-warning-soft p-3 text-sm leading-6 text-warning-ink"
                }
              >
                {t(liveErrorKey(job.last_error_code))}
              </p>
            )}
          {job.next_attempt_at && (
            <p className="text-sm leading-6 text-muted-strong">
              {t(
                job.last_error_code === "outside_working_hours"
                  ? "nextWorkingTime"
                  : job.is_buffering
                    ? "collectingUntil"
                    : "nextAttempt",
                {
                  date: liveDate(
                    job.next_attempt_at,
                    i18n.resolvedLanguage ?? "ru",
                    timezone,
                  ),
                },
              )}
            </p>
          )}
          {(job.status === "failed" || job.status === "uncertain") && (
            <div className="text-sm leading-6 text-muted-strong">
              <p>{t("waitingForResolution")}</p>
              {!job.answer && (
                <p className="mt-2">{t("retryWithPublishedHint")}</p>
              )}
              <button
                className="mt-2 cursor-pointer text-danger underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand"
                onClick={() => {
                  cancel.reset();
                  setConfirmation("cancel");
                }}
                type="button"
              >
                {t("cancelReply")}
              </button>
            </div>
          )}
          {job.status === "cancelled" && (
            <p className="text-sm leading-6 text-muted-strong">
              {t("cancelledHint")}
            </p>
          )}
          {retry.isError && confirmation !== "retry" && (
            <p className="text-sm text-danger" role="alert">
              {t(liveErrorKey(retry.error))}
            </p>
          )}
          {job.answer && (
            <section className="border-t border-line pt-5">
              <h3 className="text-sm font-semibold">{t("answer")}</h3>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6">
                {job.answer}
              </p>
            </section>
          )}
          {job.classification && (
            <InquiryClassificationDetails
              classification={job.classification}
              workspaceId={workspaceId}
              agentId={agentId}
              replyId={replyId}
            />
          )}
          {job.runs.length > 0 && (
            <section className="border-t border-line pt-5">
              <h3 className="text-sm font-semibold">
                {t("processingDetails")}
              </h3>
              <div className="mt-3 space-y-3">
                {job.runs.map((run, index) => (
                  <details className="group" key={run.id}>
                    <summary className="cursor-pointer rounded-lg bg-page px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-brand">
                      {t("attempt", { number: index + 1 })}
                    </summary>
                    <div className="mt-3">
                      <AgentRunDetails run={run} />
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
      {confirmation && (
        <AgentLiveConfirmDialog
          title={t(
            confirmation === "retry" ? "retryUncertainTitle" : "cancelTitle",
          )}
          description={t(
            confirmation === "retry" ? "retryUncertainHint" : "cancelHint",
          )}
          confirmLabel={t(
            confirmation === "retry" ? "retryUncertain" : "cancelReply",
          )}
          danger={confirmation === "cancel"}
          pending={busy}
          error={
            confirmation === "retry" && retry.isError
              ? t(liveErrorKey(retry.error))
              : confirmation === "cancel" && cancel.isError
                ? t(liveErrorKey(cancel.error))
                : undefined
          }
          onClose={() => setConfirmation(null)}
          onConfirm={async () => {
            if (confirmation === "retry") await performRetry(true);
            else {
              try {
                await cancel.mutateAsync(replyId);
                setConfirmation(null);
              } catch {
                /* Keep the confirmation and error visible. */
              }
            }
          }}
        />
      )}
    </SideDrawer>
  );
}
