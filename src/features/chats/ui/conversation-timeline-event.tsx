import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { ChatMessage } from "../api/conversations-api";

const labelByKind = {
  "inquiry.opened": "inquiryEventOpened",
  "inquiry.closed": "inquiryEventClosed",
  "inquiry.reopened": "inquiryEventReopened",
  "inquiry.status_changed": "inquiryEventStatusChanged",
  "agent.added": "agentEventAdded",
  "agent.removed": "agentEventRemoved",
  "agent.paused": "agentEventPaused",
  "agent.resumed": "agentEventResumed",
} as const;

export function ConversationTimelineEvent({
  message,
  timeFormat,
}: {
  message: ChatMessage;
  timeFormat: Intl.DateTimeFormat;
}) {
  const { t } = useTranslation("chats");
  const event = message.system_event;
  if (!event) return null;
  const actor =
    event.actor_kind === "agent"
      ? t("inquiryEventAutomatic")
      : event.actor_name;
  const context = [
    "funnel_name" in event ? event.funnel_name : null,
    actor,
  ].filter(Boolean);
  return (
    <div className="max-w-full px-2 text-center text-xs leading-5 text-muted-strong">
      <div className="flex flex-wrap items-center justify-center gap-x-1.5">
        <span>{t(labelByKind[event.kind])}</span>
        {"previous_status_name" in event &&
          event.kind === "inquiry.status_changed" && (
            <>
              <span className="max-w-full break-words font-medium text-ink">
                {event.previous_status_name}
              </span>
              <ArrowRight aria-hidden="true" className="size-3 shrink-0" />
              <span className="sr-only">{t("inquiryEventTo")}</span>
            </>
          )}
        <span className="max-w-full break-words font-medium text-ink">
          {"agent_name" in event ? event.agent_name : event.status_name}
        </span>
      </div>
      <div className="mt-0.5 flex flex-wrap items-center justify-center gap-x-1.5 text-[11px] text-muted">
        {context.map((value, index) => (
          <span
            className="inline-flex max-w-full items-center gap-1.5"
            key={index}
          >
            <span className="min-w-0 break-words">{value}</span>
            <span aria-hidden="true">·</span>
          </span>
        ))}
        <time dateTime={message.occurred_at}>
          {timeFormat.format(new Date(message.occurred_at))}
        </time>
      </div>
    </div>
  );
}
