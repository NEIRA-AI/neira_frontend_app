import { MessageSquareText, SendHorizontal } from "lucide-react";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import {
  MIN_CHAT_WIDTH,
  useResizableAgentChat,
} from "../hooks/use-resizable-agent-chat";

type AgentChatPanelProps = {
  agentName: string;
};

export function AgentChatPanel({ agentName }: AgentChatPanelProps) {
  const { t } = useTranslation("agents");
  const {
    chatWidth,
    maximumWidth,
    isResizing,
    panelRef,
    handlePointerDown,
    handlePointerMove,
    finishDrag,
    handleKeyDown,
    resetWidth,
  } = useResizableAgentChat();

  return (
    <aside
      className="relative flex min-h-[420px] min-w-0 flex-col border-t border-line bg-surface lg:h-full lg:min-h-0 lg:w-[var(--agent-chat-width)] lg:min-w-[320px] lg:max-w-[min(720px,calc(100%_-_460px))] lg:shrink-0 lg:border-t-0 lg:border-l"
      id="agent-chat-panel"
      ref={panelRef}
      style={{ "--agent-chat-width": `${chatWidth}px` } as CSSProperties}
    >
      <span className="sr-only" id="agent-chat-resize-help">
        {t("chat.resizeHelp")}
      </span>
      <div
        aria-controls="agent-chat-panel"
        aria-describedby="agent-chat-resize-help"
        aria-label={t("chat.resizeLabel")}
        aria-orientation="vertical"
        aria-valuemax={Math.round(maximumWidth)}
        aria-valuemin={MIN_CHAT_WIDTH}
        aria-valuenow={Math.round(chatWidth)}
        aria-valuetext={t("chat.resizeValue", { width: Math.round(chatWidth) })}
        className="group absolute inset-y-0 -left-2 z-30 hidden w-4 cursor-col-resize touch-none outline-none lg:block"
        onDoubleClick={resetWidth}
        onKeyDown={handleKeyDown}
        onLostPointerCapture={finishDrag}
        onPointerCancel={finishDrag}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        role="separator"
        tabIndex={0}
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 h-20 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-fill shadow-sm transition-opacity",
            isResizing
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
          )}
        />
      </div>
      <div className="flex h-20 shrink-0 items-center border-b border-line px-4">
        <h2 className="text-sm font-semibold text-ink">{t("chat.title")}</h2>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-3 sm:p-4">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-page">
          <div className="flex min-h-14 items-center gap-2 border-b border-line bg-surface px-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-medium text-brand">
              {agentName.trim().charAt(0).toLocaleUpperCase() || "A"}
            </span>
            <span className="truncate text-sm font-medium text-ink">
              {agentName}
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
              <MessageSquareText aria-hidden="true" className="size-6" />
            </span>
            <p className="mt-4 text-sm font-semibold text-ink">
              {t("chat.emptyTitle")}
            </p>
            <p className="mt-1 max-w-64 text-xs leading-5 text-muted">
              {t("chat.emptyDescription")}
            </p>
          </div>

          <div className="border-t border-line bg-surface p-3">
            <div className="flex items-center gap-2 rounded-xl bg-subtle px-3 py-2">
              <input
                aria-label={t("chat.inputPlaceholder")}
                className="min-h-8 min-w-0 flex-1 bg-transparent text-sm text-muted outline-none placeholder:text-muted/70 disabled:cursor-not-allowed"
                disabled
                placeholder={t("chat.inputPlaceholder")}
                type="text"
              />
              <button
                aria-label={t("chat.unavailable")}
                className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-fill text-on-brand opacity-50"
                disabled
                type="button"
              >
                <SendHorizontal aria-hidden="true" className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-muted">
              {t("chat.unavailable")}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
