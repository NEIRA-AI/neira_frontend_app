import { ChevronRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/features/auth";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import { useAgentConnections } from "../model/use-agent-connections";
import { useAgentReplies } from "../model/use-agent-replies";
import { liveDate } from "./agent-live-labels";
import { AgentReplyDetailDrawer } from "./agent-reply-detail-drawer";

export function AgentRepliesPanel({
  agentId,
  workspaceId,
}: {
  agentId: string;
  workspaceId: string;
}) {
  const { t, i18n } = useTranslation("agentsLive");
  const { workspaces } = useAuth();
  const timezone = workspaces.find((item) => item.id === workspaceId)?.timezone;
  const connections = useAgentConnections(workspaceId, agentId);
  const channels = connections.data?.channels ?? [];
  const [attentionOnly, setAttentionOnly] = useState(false);
  const replies = useAgentReplies(workspaceId, agentId, attentionOnly);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const items = replies.data?.pages.flatMap((page) => page.items) ?? [];
  const hasPublication = Boolean(connections.data?.publication);
  const emptyTitle = hasPublication ? "noReplies" : "notPublished";
  const emptyHint = hasPublication ? "noRepliesHint" : "notPublishedHint";
  return (
    <section className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{t("repliesTitle")}</h2>
        <Button
          aria-label={t("refresh")}
          className="size-9 p-0 text-muted-strong"
          disabled={replies.isFetching || connections.isFetching}
          onClick={() =>
            void Promise.all([replies.refetch(), connections.refetch()])
          }
          size="sm"
          variant="ghost"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </Button>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-strong">
        {t("repliesHint")}
      </p>
      {(items.length > 0 ||
        attentionOnly ||
        (replies.data?.pages[0]?.attention_count ?? 0) > 0) && (
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label={t("replyFilter")}
        >
          <Button
            aria-pressed={!attentionOnly}
            onClick={() => setAttentionOnly(false)}
            size="sm"
            variant={attentionOnly ? "ghost" : "secondary"}
          >
            {t("allReplies")}
          </Button>
          <Button
            aria-pressed={attentionOnly}
            onClick={() => setAttentionOnly(true)}
            size="sm"
            variant={attentionOnly ? "secondary" : "ghost"}
          >
            {t("needsAttention", {
              count: replies.data?.pages[0]?.attention_count ?? 0,
            })}
          </Button>
        </div>
      )}
      {replies.isPending || connections.isPending ? (
        <p className="py-6 text-sm text-muted-strong" role="status">
          {t("loading")}
        </p>
      ) : replies.isError || connections.isError ? (
        <p className="py-6 text-sm text-danger" role="alert">
          {t("loadError")}
        </p>
      ) : items.length === 0 ? (
        <div className="py-7">
          <p className="text-sm font-medium">
            {t(attentionOnly ? "noAttention" : emptyTitle)}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-strong">
            {t(attentionOnly ? "noAttentionHint" : emptyHint)}
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {items.map((job) => (
            <li key={job.id}>
              <button
                className="flex w-full cursor-pointer items-start gap-3 rounded-xl px-2 py-4 text-left hover:bg-page focus-visible:outline-2 focus-visible:outline-brand"
                onClick={() => setSelectedId(job.id)}
                type="button"
                aria-haspopup="dialog"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="break-words text-sm font-medium">
                      {job.contact_name || t("client")}
                    </span>
                    <Badge
                      tone={
                        job.status === "completed"
                          ? "success"
                          : job.status === "failed" ||
                              job.status === "uncertain"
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
                  </span>
                  <span className="mt-2 line-clamp-2 break-words text-sm leading-6 text-muted-strong">
                    {job.source_text || t("attachment")}
                  </span>
                  {job.source_message_count > 1 && (
                    <span className="mt-1 block text-xs leading-5 text-muted-strong">
                      {t("sourceMessageCount", {
                        count: job.source_message_count,
                      })}
                    </span>
                  )}
                  {job.classification_status === "failed" && (
                    <span className="mt-1 block text-xs text-danger">
                      {t("classificationFailed")}
                    </span>
                  )}
                  <span className="mt-2 block text-xs leading-5 text-muted-strong">
                    {
                      channels.find(
                        (channel) => channel.channel_id === job.channel_id,
                      )?.name
                    }{" "}
                    ·{" "}
                    {liveDate(
                      job.created_at,
                      i18n.resolvedLanguage ?? "ru",
                      timezone,
                    )}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-muted-strong"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
      {replies.hasNextPage && (
        <Button
          className="mt-4 w-full"
          disabled={replies.isFetchingNextPage}
          onClick={() => void replies.fetchNextPage()}
          size="sm"
          variant="outline"
        >
          {t(replies.isFetchingNextPage ? "loading" : "more")}
        </Button>
      )}
      {selectedId && (
        <AgentReplyDetailDrawer
          agentId={agentId}
          workspaceId={workspaceId}
          replyId={selectedId}
          timezone={timezone}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
}
