import { CircleCheck, TriangleAlert, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

export function AgentStatusToast({
  active,
  name,
  onDismiss,
}: {
  active: boolean;
  name: string;
  onDismiss: () => void;
}) {
  const { t } = useTranslation("agents");
  const Icon = active ? CircleCheck : TriangleAlert;

  return (
    <div
      className={cn(
        "fixed top-20 left-1/2 z-50 flex min-h-14 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-2xl border px-4 py-3 text-base font-medium text-ink shadow-lg sm:top-12 sm:px-5",
        active
          ? "border-feedback-success-border bg-feedback-success-surface"
          : "border-feedback-danger-border bg-feedback-danger-surface",
      )}
      role="status"
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "size-5 shrink-0",
          active ? "text-success" : "text-danger",
        )}
      />
      <span className="min-w-0 break-words">
        {t(active ? "toastActivated" : "toastStopped", { name })}
      </span>
      {active && (
        <button
          aria-label={t("dismissToast")}
          className="ml-2 grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-muted hover:bg-success/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success"
          onClick={onDismiss}
          type="button"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}
