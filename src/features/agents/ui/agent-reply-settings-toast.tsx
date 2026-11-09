import { CircleAlert, CircleCheck, X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

export type ReplySettingsNotice = { kind: "success" | "error" };

export function AgentReplySettingsToast({
  notice,
  onDismiss,
  message,
}: {
  notice: ReplySettingsNotice;
  onDismiss: () => void;
  message?: string;
}) {
  const { t } = useTranslation("agents");
  const success = notice.kind === "success";
  const Icon = success ? CircleCheck : CircleAlert;

  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 4500);
    return () => window.clearTimeout(timer);
  }, [notice, onDismiss]);

  return createPortal(
    <div
      className={cn(
        "fixed top-20 left-1/2 z-50 flex min-h-14 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium text-ink shadow-lg sm:top-12 sm:px-5",
        success
          ? "border-feedback-success-border bg-feedback-success-surface"
          : "border-feedback-danger-border bg-feedback-danger-surface",
      )}
      role={success ? "status" : "alert"}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "size-5 shrink-0",
          success ? "text-success" : "text-danger",
        )}
      />
      <span className="min-w-0 break-words">
        {message ??
          t(
            success
              ? "replySettings.appliedToast"
              : "replySettings.failedToast",
          )}
      </span>
      <button
        aria-label={t("dismissToast")}
        className="ml-2 grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-muted-strong hover:bg-ink-5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        onClick={onDismiss}
        type="button"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>,
    document.body,
  );
}
