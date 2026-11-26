import { useEffect, useId, useState } from "react";
import { CheckCircle2, ChevronLeft, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { z } from "zod";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { BillingDialog } from "./billing-dialog";

type Fields = {
  email: string;
  telegram: string;
  phone: string;
  question: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

export function RequestDialog({
  kind,
  fail,
  onClose,
  onBack,
}: {
  kind: "invoice" | "help";
  fail: boolean;
  onClose: () => void;
  onBack?: () => void;
}) {
  const { t } = useTranslation("billingPreview");
  const id = useId();
  const [fields, setFields] = useState<Fields>({
    email: "",
    telegram: "",
    phone: "",
    question: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submission, setSubmission] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");
  const pending = submission === "pending";
  const invoice = kind === "invoice";
  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(
      () => setSubmission(fail ? "error" : "success"),
      650,
    );
    return () => window.clearTimeout(timer);
  }, [pending, fail]);

  function validate() {
    const next: Errors = {};
    if (invoice) {
      if (!fields.email.trim())
        next.email = t("forms.invoice.validation.emailRequired");
      else if (!z.email().safeParse(fields.email.trim()).success)
        next.email = t("forms.invoice.validation.emailInvalid");
      if (
        fields.telegram &&
        !/^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(fields.telegram.trim())
      )
        next.telegram = t("forms.invoice.validation.telegramInvalid");
    } else {
      if (fields.question.trim().length < 10)
        next.question = t("forms.assistance.validation.questionMin");
      else if (fields.question.trim().length > 2000)
        next.question = t("forms.assistance.validation.questionMax");
    }
    if (invoice && !fields.phone.trim())
      next.phone = t("forms.common.validation.phoneRequired");
    else if (fields.phone && !/^[\d+()\- ]+$/.test(fields.phone))
      next.phone = t("forms.common.validation.phoneCharacters");
    else if (fields.phone && fields.phone.replace(/\D/g, "").length < 10)
      next.phone = t("forms.common.validation.phoneComplete");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function change(name: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (submission === "error") setSubmission("idle");
  }

  return (
    <BillingDialog
      busy={pending}
      description={t(
        invoice
          ? "paymentMethod.invoice.description"
          : "helpRequest.description",
      )}
      onClose={onClose}
      title={t(invoice ? "paymentMethod.invoice.title" : "helpRequest.title")}
    >
      {submission === "success" ? (
        <div className="mt-6 space-y-5" role="status">
          <CheckCircle2
            aria-hidden="true"
            className="size-10 text-success-ink"
          />
          <p className="text-sm leading-6">
            {t(invoice ? "preview.invoiceSaved" : "preview.helpSaved")}
          </p>
          <Button className="w-full" onClick={onClose}>
            {t("actions.close")}
          </Button>
        </div>
      ) : (
        <form
          className="mt-5 space-y-5"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!pending && validate()) setSubmission("pending");
          }}
        >
          {onBack && (
            <Button
              className="min-h-6 px-0 text-sm text-muted"
              disabled={pending}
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
                aria-describedby={
                  errors.question ? `${id}-question-error` : undefined
                }
                aria-invalid={Boolean(errors.question)}
                className={cn(
                  "min-h-[120px] w-full resize-y rounded-xl border border-transparent bg-subtle px-4 py-3 text-sm outline-none placeholder:text-muted-strong focus-visible:border-brand",
                  errors.question && "border-danger",
                )}
                disabled={pending}
                id={`${id}-question`}
                maxLength={2100}
                onChange={(event) =>
                  change("question", event.currentTarget.value)
                }
                placeholder={t("forms.assistance.placeholders.question")}
                value={fields.question}
              />
              {errors.question && (
                <p
                  className="mt-1 text-xs text-danger"
                  id={`${id}-question-error`}
                >
                  {errors.question}
                </p>
              )}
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
                    aria-describedby={
                      errors[name] ? `${id}-${name}-error` : undefined
                    }
                    aria-invalid={Boolean(errors[name])}
                    autoComplete={
                      name === "email"
                        ? "email"
                        : name === "phone"
                          ? "tel"
                          : "off"
                    }
                    className="border-transparent bg-subtle placeholder:text-muted-strong"
                    disabled={pending}
                    id={`${id}-${name}`}
                    maxLength={name === "phone" ? 30 : 254}
                    onChange={(event) =>
                      change(name, event.currentTarget.value)
                    }
                    placeholder={label}
                    type={
                      name === "email"
                        ? "email"
                        : name === "phone"
                          ? "tel"
                          : "text"
                    }
                    value={fields[name]}
                  />
                  {errors[name] && (
                    <p
                      className="mt-1 text-xs text-danger"
                      id={`${id}-${name}-error`}
                    >
                      {errors[name]}
                    </p>
                  )}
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
          {submission === "error" && (
            <p className="text-sm text-danger" role="alert">
              {t("preview.submitError")}
            </p>
          )}
          <div className="flex justify-end">
            <Button className="min-h-11" disabled={pending} type="submit">
              {pending && (
                <Loader2
                  aria-hidden="true"
                  className="size-4 animate-spin motion-reduce:animate-none"
                />
              )}
              {t(pending ? "actions.submitting" : "actions.submitRequest")}
            </Button>
          </div>
        </form>
      )}
    </BillingDialog>
  );
}
