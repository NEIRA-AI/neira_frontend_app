import { useTranslation } from "react-i18next";

import { Card } from "@/shared/ui/card";

import type { ConnectStep } from "../model/use-connect-channel-flow";

export function ConnectProgress({
  step,
  includesFunnel,
}: {
  step: ConnectStep;
  includesFunnel: boolean;
}) {
  const { t } = useTranslation("channels");
  const labels = [
    t("choose"),
    t("setup"),
    ...(includesFunnel ? [t("connectFunnel")] : []),
  ];

  return (
    <Card className="border-0 p-4 sm:p-5 xl:p-4">
      <h2 className="text-sm font-semibold">{t("connectTitle")}</h2>
      <div
        aria-label={`${step} / ${labels.length}`}
        aria-valuemax={labels.length}
        aria-valuemin={1}
        aria-valuenow={step}
        aria-valuetext={labels[step - 1]}
        className="mt-4 h-1 overflow-hidden rounded-full bg-subtle"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-brand-fill transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${(step / labels.length) * 100}%` }}
        />
      </div>
      <ol
        className={`mt-5 grid gap-2 xl:flex xl:flex-col xl:gap-3 ${includesFunnel ? "grid-cols-3" : "grid-cols-2"}`}
      >
        {labels.map((label, index) => (
          <li
            aria-current={step === index + 1 ? "step" : undefined}
            className={`flex min-w-0 items-start gap-1.5 text-xs leading-tight sm:text-sm xl:items-center ${step === index + 1 ? "font-semibold text-ink" : "text-muted"}`}
            key={label}
          >
            <span aria-hidden="true" className="shrink-0">
              {index + 1}.
            </span>
            <span className="min-w-0">{label}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
