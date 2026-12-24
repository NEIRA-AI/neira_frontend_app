import { useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import type {
  AdminBillingDetail,
  AdminBillingInvoice,
  AdminBillingOperation,
} from "../../api/admin-billing-api";
import { formString } from "../ai-form-values";
import {
  SettingField,
  SettingNumber,
  SettingSelect,
} from "../ai-settings-fields";
import { dateTime } from "./formatting";
import {
  InvoiceBreakdown,
  InvoiceFields,
  OperationComment,
} from "./invoice-terms";
import { OperationPreview } from "./operation-preview";
import {
  contactLimit,
  localMinute,
  reviewOperation,
  type OperationError,
  type OperationReview,
} from "./operation-values";

const categories = [
  "bonus",
  "partnership",
  "compensation",
  "testing",
  "adjustment",
  "other",
] as const;

export function OperationForm({
  account,
  action,
  invoice,
  onCancel,
  onSubmit,
  pending,
  error,
}: {
  account: AdminBillingDetail;
  action: AdminBillingOperation["action"];
  invoice?: AdminBillingInvoice;
  onCancel: () => void;
  onSubmit: (input: AdminBillingOperation) => void;
  pending: boolean;
  error: string | null;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  const grant = action === "grant";
  const restore = action === "restore";
  const payment = action === "payment";
  const debit = action === "debit";
  const canKeep = (grant || restore) && account.period_contacts_granted > 0;
  const [mode, setMode] = useState(
    canKeep || debit ? "keep" : restore ? "exact" : "extend",
  );
  const [category, setCategory] = useState<string>("bonus");
  const [days, setDays] = useState("");
  const [review, setReview] = useState<OperationReview | null>(null);
  const [issue, setIssue] = useState<OperationError | null>(null);
  const [attempted, setAttempted] = useState(false);
  const attempts = useRef(new Map<string, string>());
  const [opened] = useState(Date.now);
  const selected = categories.find((key) => key === category);
  const prefix = payment
    ? t("operation.paid")
    : grant && selected
      ? t(`operation.${selected}`)
      : "";
  const partner = grant && category === "partnership";
  const required = partner || !prefix || (grant && category === "other");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || review) return;
    const form = new FormData(event.currentTarget);
    const comment = formString(form, "comment");
    if (required && !comment) return setIssue("reason");
    const reason = [prefix, comment].filter(Boolean).join(" — ");
    const next = reviewOperation(account, action, invoice, form, mode, reason);
    if (typeof next === "string") return setIssue(next);
    setIssue(null);
    setAttempted(false);
    setReview(next);
  }

  function confirm() {
    if (pending || !review || review.input.revision !== account.revision)
      return;
    const key = JSON.stringify([account.workspace_id, review.input]);
    const requestId = attempts.current.get(key) ?? crypto.randomUUID();
    attempts.current.set(key, requestId);
    setAttempted(true);
    onSubmit({ ...review.input, request_id: requestId });
  }

  if (restore && !account.restorations.length && !review) {
    return (
      <p className="text-sm text-muted">{t("operation.nothingToRestore")}</p>
    );
  }

  return (
    <>
      <form
        className="space-y-4"
        hidden={Boolean(review)}
        onChange={() => setIssue(null)}
        onSubmit={prepare}
      >
        {payment && (
          <>
            {invoice && <InvoiceBreakdown invoice={invoice} />}
            <div className="space-y-1">
              <h3 className="font-semibold">{t("operation.actual")}</h3>
              <p className="text-sm text-muted">{t("operation.checkTerms")}</p>
            </div>
            <InvoiceFields invoice={invoice} />
          </>
        )}
        {grant && (
          <SettingSelect
            hint={t("operation.grantHint")}
            label={t("operation.category")}
            onValueChange={setCategory}
            options={categories.map((key) => ({
              value: key,
              label: t(`operation.${key}`),
            }))}
            value={category}
          />
        )}
        {(grant || debit) && (
          <SettingNumber
            hint={
              debit
                ? t("operation.available", {
                    available: (
                      account.contacts_balance - account.reserved
                    ).toLocaleString(locale),
                    reserved: account.reserved.toLocaleString(locale),
                  })
                : undefined
            }
            inputMode="numeric"
            label={t("operation.contacts")}
            max={contactLimit}
            min={1}
            name="contacts"
            required
            step={1}
          />
        )}
        {restore && (
          <SettingSelect
            defaultValue={
              account.restorations.length === 1
                ? account.restorations[0]?.id
                : "unselected"
            }
            label={t("operation.expired")}
            name="expiration_id"
            options={[
              {
                value: "unselected",
                label: t("operation.selectExpiration"),
                disabled: true,
              },
              ...account.restorations.map((item) => ({
                value: item.id,
                label: t("operation.expiration", {
                  contacts: item.contacts.toLocaleString(locale),
                  date: dateTime(item.expired_at, locale, account.timezone),
                }),
              })),
            ]}
          />
        )}
        {!payment && !debit && (
          <>
            {(!restore || canKeep) && (
              <SettingSelect
                label={t("operation.period")}
                onValueChange={setMode}
                options={[
                  ...(canKeep
                    ? [{ value: "keep", label: t("operation.keep") }]
                    : []),
                  ...(!restore
                    ? [{ value: "extend", label: t("operation.extend") }]
                    : []),
                  { value: "exact", label: t("operation.exact") },
                ]}
                value={mode}
              />
            )}
            {mode === "extend" && (
              <SettingField label={t("operation.days")}>
                {(field) => (
                  <div className="flex flex-wrap gap-2">
                    <Input
                      {...field}
                      className="min-h-10 min-w-24 flex-1 px-3 tabular-nums"
                      inputMode="numeric"
                      type="number"
                      min={1}
                      name="duration_days"
                      value={days}
                      onChange={(event) => setDays(event.target.value)}
                      required
                      step={1}
                    />
                    <div className="flex gap-1">
                      {[7, 14, 30].map((value) => (
                        <Button
                          key={value}
                          size="sm"
                          variant="outline"
                          type="button"
                          onClick={() => {
                            setDays(String(value));
                            setIssue(null);
                          }}
                        >
                          +{t("operation.duration", { days: value })}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </SettingField>
            )}
            {mode === "exact" && <DateField name="expires_at" />}
          </>
        )}
        {payment && (
          <DateField
            name="paid_at"
            defaultValue={localMinute(opened, account.timezone)}
          />
        )}
        {!debit && (
          <div className="space-y-1 text-xs leading-5 text-muted">
            <p>{t("operation.timezone", { timezone: account.timezone })}</p>
            {payment && <p>{t("operation.paymentHint")}</p>}
          </div>
        )}
        <OperationComment
          label={t(
            partner
              ? "operation.partnerTerms"
              : required
                ? "operation.reason"
                : payment
                  ? "operation.note"
                  : "operation.comment",
          )}
          maxLength={prefix ? 500 - prefix.length - 3 : 500}
          required={required}
        />
        {issue && (
          <p className="text-sm text-danger" role="alert">
            {t(`operation.errors.${issue}`)}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-2">
          <Button onClick={onCancel} variant="outline">
            {t("operation.cancel")}
          </Button>
          <Button type="submit">{t("operation.review")}</Button>
        </div>
      </form>
      {review && (
        <OperationPreview
          account={account}
          error={attempted ? error : null}
          invoice={invoice}
          onConfirm={confirm}
          onEdit={() => setReview(null)}
          pending={pending}
          review={review}
        />
      )}
    </>
  );
}

function DateField({
  name,
  defaultValue,
}: {
  name: "expires_at" | "paid_at";
  defaultValue?: string;
}) {
  const { t } = useTranslation("adminConsole");
  return (
    <SettingField
      label={t(name === "paid_at" ? "operation.paidAt" : "operation.until")}
    >
      {(field) => (
        <Input
          {...field}
          className="min-h-10 min-w-0 px-3 tabular-nums"
          defaultValue={defaultValue}
          max="9999-12-31T23:59"
          name={name}
          required
          type="datetime-local"
        />
      )}
    </SettingField>
  );
}
