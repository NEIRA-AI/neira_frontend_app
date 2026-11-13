import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export function ToolActionName({ actionId }: { actionId: string }) {
  const { t } = useTranslation("tools");
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const copied = status === "copied";
  const copyLabel = t("copyActionName", { name: actionId });
  const Icon = copied ? Check : Copy;

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyName() {
    try {
      await navigator.clipboard.writeText(actionId);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-w-0">
      <button
        aria-label={copyLabel}
        className="inline-flex min-h-7 max-w-full cursor-pointer items-center gap-1.5 rounded-md bg-subtle px-2 py-1 text-xs text-muted-strong transition-colors hover:bg-brand-soft hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        onClick={() => void copyName()}
        title={copied ? t("actionNameCopied") : copyLabel}
        type="button"
      >
        <code className="min-w-0 text-left break-all">{actionId}</code>
        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      </button>
      <span className="sr-only" role="status">
        {copied ? t("actionNameCopied") : ""}
      </span>
      {status === "error" && (
        <p className="mt-1 text-xs text-danger" role="alert">
          {t("actionNameCopyError")}
        </p>
      )}
    </div>
  );
}
