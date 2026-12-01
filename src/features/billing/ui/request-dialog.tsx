import { ChevronLeft, LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { z } from "zod";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { BillingDialog } from "./billing-dialog";

const invoiceFields = ["email", "telegram", "phone"] as const;
type InvoiceField = (typeof invoiceFields)[number];
type InvoiceContacts = Record<InvoiceField, string>;

type InvoiceFieldErrors = Partial<
  Record<
    InvoiceField,
    | "emailRequired"
    | "emailInvalid"
    | "telegramInvalid"
    | "phoneRequired"
    | "phoneInvalid"
  >
>;

export type InvoiceForm = {
  canSubmit: boolean;
  onSubmit: (contacts: InvoiceContacts) => void;
  submitting: boolean;
  error: "conflict" | "failed" | null;
  onClearError: () => void;
};

type RequestDialogProps = { onClose: () => void } & (
  { kind: "help" } | { kind: "invoice"; form: InvoiceForm; onBack: () => void }
);

function validateInvoice(contacts: InvoiceContacts): InvoiceFieldErrors {
  const errors: InvoiceFieldErrors = {};
  if (!contacts.email) errors.email = "emailRequired";
  else if (!z.email().max(254).safeParse(contacts.email).success)
    errors.email = "emailInvalid";
  if (
    contacts.telegram &&
    !/^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(contacts.telegram)
  ) {
    errors.telegram = "telegramInvalid";
  }
  if (!contacts.phone) errors.phone = "phoneRequired";
  else if (
    contacts.phone.length > 30 ||
    !/^\+?[0-9 ()-]+$/.test(contacts.phone) ||
    !/^[0-9]{10,15}$/.test(contacts.phone.replace(/\D/g, ""))
  ) {
    errors.phone = "phoneInvalid";
  }
  return errors;
}

export function RequestDialog(props: RequestDialogProps) {
  const { t } = useTranslation("billing");
  const id = useId();
  const invoice = props.kind === "invoice" ? props : null;
  const submitting = invoice?.form.submitting ?? false;
  const [values, setValues] = useState<InvoiceContacts>({
    email: "",
    telegram: "",
    phone: "",
  });
  const [errors, setErrors] = useState<InvoiceFieldErrors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!invoice?.form.canSubmit || submitting) return;
    const contacts = {
      email: values.email.trim(),
      phone: values.phone.trim(),
      telegram: values.telegram.trim(),
    };
    const nextErrors = validateInvoice(contacts);
    setErrors(nextErrors);
    const firstInvalid = invoiceFields.find((name) => nextErrors[name]);
    if (firstInvalid) {
      event.currentTarget
        .querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }
    const separator = contacts.email.lastIndexOf("@");
    invoice.form.onSubmit({
      email:
        contacts.email.slice(0, separator + 1) +
        contacts.email.slice(separator + 1).toLowerCase(),
      phone: contacts.phone.replace(/[ ()-]/g, ""),
      telegram: contacts.telegram.replace(/^@/, "").toLowerCase(),
    });
  }

  const content = (
    <>
      {invoice && (
        <Button
          className="min-h-6 px-0 text-sm text-muted"
          disabled={submitting}
          onClick={invoice.onBack}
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
        {(invoice ? invoiceFields : (["phone"] as const)).map((name) => {
          const label =
            name === "phone" && !invoice
              ? t("forms.assistance.placeholders.phone")
              : t(`forms.invoice.placeholders.${name}`);
          const error = errors[name];
          return (
            <div key={name}>
              <label className="sr-only" htmlFor={`${id}-${name}`}>
                {label}
              </label>
              <Input
                aria-describedby={error ? `${id}-${name}-error` : undefined}
                aria-invalid={error ? true : undefined}
                autoComplete={
                  name === "email" ? "email" : name === "phone" ? "tel" : "off"
                }
                className="border-transparent bg-subtle placeholder:text-muted-strong"
                disabled={submitting}
                id={`${id}-${name}`}
                maxLength={
                  name === "phone" ? 30 : name === "telegram" ? 33 : 254
                }
                name={invoice ? name : undefined}
                onChange={
                  invoice
                    ? (event) => {
                        const value = event.currentTarget.value;
                        setValues((current) => ({ ...current, [name]: value }));
                        setErrors((current) => ({
                          ...current,
                          [name]: undefined,
                        }));
                        invoice.form.onClearError();
                      }
                    : undefined
                }
                placeholder={label}
                required={!!invoice && name !== "telegram"}
                type={
                  name === "email" ? "email" : name === "phone" ? "tel" : "text"
                }
                value={invoice ? values[name] : undefined}
              />
              {error && (
                <p
                  className="mt-1 text-xs text-danger"
                  id={`${id}-${name}-error`}
                  role="alert"
                >
                  {t(`forms.invoice.validation.${error}`)}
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
      {invoice?.form.error && (
        <p className="text-sm text-danger" role="alert">
          {t(`forms.invoice.${invoice.form.error}`)}
        </p>
      )}
      <div className="flex justify-end">
        <Button
          className="min-h-11"
          disabled={!invoice?.form.canSubmit || submitting}
          type={invoice ? "submit" : "button"}
        >
          {submitting && (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 animate-spin motion-reduce:animate-none"
            />
          )}
          {t(submitting ? "forms.invoice.submitting" : "actions.submitRequest")}
        </Button>
      </div>
    </>
  );

  return (
    <BillingDialog
      busy={submitting}
      description={t(
        invoice
          ? "paymentMethod.invoice.description"
          : "helpRequest.description",
      )}
      onClose={props.onClose}
      title={t(invoice ? "paymentMethod.invoice.title" : "helpRequest.title")}
    >
      {invoice ? (
        <form className="mt-5 space-y-5" noValidate onSubmit={submit}>
          {content}
        </form>
      ) : (
        <div className="mt-5 space-y-5">{content}</div>
      )}
    </BillingDialog>
  );
}
