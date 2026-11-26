import * as Popover from "@radix-ui/react-popover";
import { Settings2, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/select";
import {
  balanceStates,
  historyStates,
  paymentResults,
  type BalanceState,
  type HistoryState,
  type PaymentResult,
} from "../model/preview";

export function PreviewControls({
  balance,
  history,
  outcome,
  formError,
  onBalance,
  onHistory,
  onOutcome,
  onFormError,
  onReset,
  onShowOutcome,
}: {
  balance: BalanceState;
  history: HistoryState;
  outcome: PaymentResult;
  formError: boolean;
  onBalance: (value: BalanceState) => void;
  onHistory: (value: HistoryState) => void;
  onOutcome: (value: PaymentResult) => void;
  onFormError: (value: boolean) => void;
  onReset: () => void;
  onShowOutcome: () => void;
}) {
  const { t } = useTranslation("billingPreview");
  const label = t("preview.states");
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button
          aria-label={label}
          className="min-h-9 gap-2 text-xs"
          variant="outline"
        >
          <Settings2 aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">{label}</span>
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          aria-label={label}
          className="z-40 w-[min(320px,calc(100vw-24px))] space-y-4 rounded-xl border border-line bg-surface p-4 text-ink shadow-lg outline-none"
          collisionPadding={12}
          sideOffset={8}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">{label}</h2>
            <Popover.Close
              aria-label={t("preview.closeStates")}
              className="grid size-7 cursor-pointer place-items-center rounded text-muted hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand"
            >
              <X aria-hidden="true" className="size-4" />
            </Popover.Close>
          </div>
          <label className="block text-xs text-muted">
            {t("preview.balance")}
            <Select
              ariaLabel={t("preview.balance")}
              className="mt-1 w-full text-sm"
              onValueChange={(value) =>
                onBalance(
                  balanceStates.find((state) => state === value) ?? "active",
                )
              }
              options={balanceStates.map((value) => ({
                value,
                label: t(`preview.${value}`),
              }))}
              value={balance}
            />
          </label>
          <label className="block text-xs text-muted">
            {t("preview.history")}
            <Select
              ariaLabel={t("preview.history")}
              className="mt-1 w-full text-sm"
              onValueChange={(value) =>
                onHistory(
                  historyStates.find((state) => state === value) ?? "list",
                )
              }
              options={historyStates.map((value) => ({
                value,
                label: t(`preview.${value}`),
              }))}
              value={history}
            />
          </label>
          <label className="block text-xs text-muted">
            {t("preview.outcome")}
            <Select
              ariaLabel={t("preview.outcome")}
              className="mt-1 w-full text-sm"
              onValueChange={(value) =>
                onOutcome(
                  paymentResults.find((state) => state === value) ?? "success",
                )
              }
              options={paymentResults.map((value) => ({
                value,
                label: t(`paymentStatus.${value}.title`),
              }))}
              value={outcome}
            />
          </label>
          <label className="block text-xs text-muted">
            {t("preview.formResult")}
            <Select
              ariaLabel={t("preview.formResult")}
              className="mt-1 w-full text-sm"
              onValueChange={(value) => onFormError(value === "error")}
              options={[
                { value: "success", label: t("preview.responseSuccess") },
                { value: "error", label: t("preview.responseError") },
              ]}
              value={formError ? "error" : "success"}
            />
          </label>
          <div className="flex flex-col gap-2 border-t border-line pt-3">
            <Popover.Close asChild>
              <Button onClick={onShowOutcome} size="sm" variant="outline">
                {t("preview.openOutcome")}
              </Button>
            </Popover.Close>
            <Popover.Close asChild>
              <Button onClick={onReset} size="sm" variant="ghost">
                {t("preview.reset")}
              </Button>
            </Popover.Close>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
