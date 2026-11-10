import { ChevronDown, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import type { InquiryClassificationRead } from "../api/agent-live-api";
import { useRetryInquiryClassification } from "../model/use-retry-inquiry-classification";

export function InquiryClassificationDetails({
  classification,
  workspaceId,
  agentId,
  replyId,
}: {
  classification: InquiryClassificationRead;
  workspaceId: string;
  agentId: string;
  replyId: string;
}) {
  const { t, i18n } = useTranslation("agentsLive");
  const retry = useRetryInquiryClassification(workspaceId, agentId);
  const percent = new Intl.NumberFormat(i18n.resolvedLanguage, {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const pending = ["pending", "running", "retry"].includes(
    classification.status,
  );
  return (
    <section className="border-t border-line pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold">{t("classificationTitle")}</h3>
        <span className="text-xs text-muted-strong">Jev · TypeSafe</span>
      </div>
      <p
        className={`mt-2 text-sm leading-6 ${classification.status === "failed" ? "text-danger" : "text-muted-strong"}`}
      >
        {t(
          pending
            ? "classificationWaiting"
            : classification.status === "failed"
              ? "classificationFailed"
              : classification.outcome === "changed"
                ? "classificationChanged"
                : classification.outcome === "unchanged"
                  ? "classificationUnchanged"
                  : classification.outcome === "low_probability"
                    ? "classificationUncertain"
                    : "classificationSkipped",
          { name: classification.selected_status_name ?? "" },
        )}
      </p>
      {classification.probabilities.length > 0 && (
        <details className="group mt-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded py-1 text-xs font-medium text-muted-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
            {t("classificationProbabilities")}
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform group-open:rotate-180"
            />
          </summary>
          <dl className="mt-2 space-y-1.5">
            {classification.probabilities.map((item) => (
              <div
                className="flex items-baseline justify-between gap-4 text-xs leading-5"
                key={item.status_id}
              >
                <dt className="min-w-0 break-words">
                  {item.status_id === "keep_current"
                    ? t("classificationKeepCurrent")
                    : item.status_name}
                </dt>
                <dd className="shrink-0 text-muted-strong tabular-nums">
                  {percent.format(item.probability)}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      {classification.status === "failed" && (
        <Button
          className="mt-3"
          disabled={retry.isPending}
          onClick={() => {
            void retry.mutateAsync(replyId).catch(() => {});
          }}
          size="sm"
          variant="outline"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {t("classificationRetry")}
        </Button>
      )}
      {retry.isError && (
        <p className="mt-2 text-sm text-danger" role="alert">
          {t("classificationRetryError")}
        </p>
      )}
    </section>
  );
}
