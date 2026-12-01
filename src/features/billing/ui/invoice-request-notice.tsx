import { CircleCheck, X } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function InvoiceRequestNotice({ onDismiss }: { onDismiss: () => void }) {
  const { t } = useTranslation("billing");

  useEffect(() => {
    const timeout = window.setTimeout(onDismiss, 5000);
    return () => window.clearTimeout(timeout);
  }, [onDismiss]);

  return (
    <div
      className="fixed top-20 left-1/2 z-50 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink shadow-xl lg:top-5"
      role="status"
    >
      <CircleCheck
        aria-hidden="true"
        className="size-5 shrink-0 text-success"
      />
      <span>{t("forms.invoice.success")}</span>
      <button
        aria-label={t("forms.invoice.dismissNotice")}
        className="rounded p-1 text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
        onClick={onDismiss}
        type="button"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
