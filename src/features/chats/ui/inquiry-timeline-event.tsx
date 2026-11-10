import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { ChatMessage } from "../api/conversations-api";

export function InquiryTimelineEvent({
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
  return (
    <div className="max-w-full px-2 text-center text-xs leading-5 text-muted-strong">
      <div className="flex flex-wrap items-center justify-center gap-x-1.5">
        <span>
          {t(
            event.kind === "inquiry.status_changed"
              ? "inquiryEventStatusChanged"
              : event.kind === "inquiry.closed"
                ? "inquiryEventClosed"
                : event.kind === "inquiry.reopened"
                  ? "inquiryEventReopened"
                  : "inquiryEventOpened",
          )}
        </span>
        {event.kind === "inquiry.status_changed" && (
          <>
            <span className="max-w-full break-words font-medium text-ink">
              {event.previous_status_name}
            </span>
            <ArrowRight aria-hidden="true" className="size-3 shrink-0" />
            <span className="sr-only">{t("inquiryEventTo")}</span>
          </>
        )}
        <span className="max-w-full break-words font-medium text-ink">
          {event.status_name}
        </span>
      </div>
      <div className="mt-0.5 flex flex-wrap items-center justify-center gap-x-1.5 text-[11px] text-muted">
        <span className="max-w-full break-words">{event.funnel_name}</span>
        {actor && (
          <>
            <span aria-hidden="true">·</span>
            <span>{actor}</span>
          </>
        )}
        <span aria-hidden="true">·</span>
        <time dateTime={message.occurred_at}>
          {timeFormat.format(new Date(message.occurred_at))}
        </time>
      </div>
    </div>
  );
}
