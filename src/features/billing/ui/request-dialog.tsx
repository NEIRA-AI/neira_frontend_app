import { ChevronLeft } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { BillingDialog } from "./billing-dialog";

export function RequestDialog({
  kind,
  onClose,
  onBack,
}: {
  kind: "invoice" | "help";
  onClose: () => void;
  onBack?: () => void;
}) {
  const { t } = useTranslation("billing");
  const id = useId();
  const invoice = kind === "invoice";

  return (
    <BillingDialog
      description={t(
        invoice
          ? "paymentMethod.invoice.description"
          : "helpRequest.description",
      )}
      onClose={onClose}
      title={t(invoice ? "paymentMethod.invoice.title" : "helpRequest.title")}
    >
      <div className="mt-5 space-y-5">
        {onBack && (
          <Button
            className="min-h-6 px-0 text-sm text-muted"
            onClick={onBack}
            size="sm"
            variant="ghost"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
            {t("actions.back")}
          </Button>
        )}
        {!invoice && (
          <div>
            <label className="sr-only" htmlFor={`${id}-question`}>
              {t("forms.assistance.placeholders.question")}
            </label>
            <textarea
              className="min-h-[120px] w-full resize-y rounded-xl border border-transparent bg-subtle px-4 py-3 text-sm outline-none placeholder:text-muted-strong focus-visible:border-brand"
              id={`${id}-question`}
              maxLength={2100}
              placeholder={t("forms.assistance.placeholders.question")}
            />
          </div>
        )}
        <div className="space-y-3">
          {(invoice
            ? (["email", "telegram", "phone"] as const)
            : (["phone"] as const)
          ).map((name) => {
            const label =
              name === "phone" && !invoice
                ? t("forms.assistance.placeholders.phone")
                : t(`forms.invoice.placeholders.${name}`);
            return (
              <div key={name}>
                <label className="sr-only" htmlFor={`${id}-${name}`}>
                  {label}
                </label>
                <Input
                  autoComplete={
                    name === "email"
                      ? "email"
                      : name === "phone"
                        ? "tel"
                        : "off"
                  }
                  className="border-transparent bg-subtle placeholder:text-muted-strong"
                  id={`${id}-${name}`}
                  maxLength={name === "phone" ? 30 : 254}
                  placeholder={label}
                  type={
                    name === "email"
                      ? "email"
                      : name === "phone"
                        ? "tel"
                        : "text"
                  }
                />
              </div>
            );
          })}
        </div>
        <p className="text-xs leading-5 text-muted">
          {t(
            invoice
              ? "paymentMethod.invoice.afterSubmit"
              : "helpRequest.afterSubmit",
          )}
        </p>
        <div className="flex justify-end">
          <Button className="min-h-11" disabled>
            {t("actions.submitRequest")}
          </Button>
        </div>
      </div>
    </BillingDialog>
  );
}
