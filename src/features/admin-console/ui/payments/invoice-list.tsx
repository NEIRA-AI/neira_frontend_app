import { ChevronRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/select";
import { SideDrawer } from "@/shared/ui/side-drawer";

import {
  billingError,
  type AdminBillingInvoice,
  type AdminBillingInvoiceUpdate,
} from "../../api/admin-billing-api";
import {
  useInvoices,
  useUpdateInvoice,
  type BillingAccess,
} from "../../model/use-admin-billing";
import { formString } from "../ai-form-values";
import {
  InvoiceFields,
  InvoiceBreakdown,
  OperationComment,
} from "./invoice-terms";
import {
  issuedTerms,
  paidTerms,
  readInvoice,
  type OperationError,
} from "./operation-values";
import { dateTime, money } from "./formatting";
import { headClass, Results, rowClass, SearchBar } from "./list-controls";

const columns =
  "sm:grid-cols-[minmax(0,2fr)_minmax(6rem,1.3fr)_minmax(6rem,1fr)_8rem_1rem]";
const statuses = ["new", "issued", "paid", "canceled"] as const;
const tones = {
  new: "brandSoft",
  issued: "warning",
  paid: "success",
  canceled: "neutral",
} as const;

type Props = {
  scope: BillingAccess;
  onPay: (invoice: AdminBillingInvoice) => void;
  onAccount: (id: string) => void;
};

function InvoiceStatus({ status }: { status: AdminBillingInvoice["status"] }) {
  const { t } = useTranslation("adminConsole");
  return (
    <Badge tone={tones[status]}>{t(`payments.invoiceStatus.${status}`)}</Badge>
  );
}

export function InvoiceList({ scope, onPay, onAccount }: Props) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<AdminBillingInvoice["status"]>();
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState<AdminBillingInvoice>();
  const query = useInvoices(scope, { q: search, status, offset });

  return (
    <div className="space-y-4">
      <SearchBar
        placeholder={t("payments.invoiceSearch")}
        onSearch={(value) => {
          if (value !== search) {
            setSearch(value);
            setOffset(0);
          }
        }}
        fetching={query.isFetching}
        onRefresh={() => void query.refetch()}
      >
        <Select
          ariaLabel={t("payments.status")}
          className="max-sm:grow"
          value={status ?? "all"}
          options={[
            { value: "all", label: t("payments.allStatuses") },
            ...statuses.map((value) => ({
              value,
              label: t(`payments.invoiceStatus.${value}`),
            })),
          ]}
          onValueChange={(value) => {
            setStatus(statuses.find((item) => item === value));
            setOffset(0);
          }}
        />
      </SearchBar>
      <Results
        query={query}
        offset={offset}
        onOffset={setOffset}
        empty={t(search || status ? "payments.empty" : "payments.noInvoices")}
      >
        {(rows) => (
          <>
            <div className={cn(headClass, columns)}>
              <span>{t("payments.account")}</span>
              <span>{t("payments.package")}</span>
              <span>{t("payments.recorded")}</span>
              <span>{t("payments.status")}</span>
            </div>
            {rows.map((invoice) => {
              const terms =
                paidTerms(invoice) ?? issuedTerms(invoice) ?? invoice;
              return (
                <button
                  type="button"
                  key={invoice.id}
                  onClick={() => setSelected(invoice)}
                  className={cn(
                    rowClass,
                    "grid-cols-[minmax(0,1fr)_auto_1rem]",
                    columns,
                  )}
                >
                  <span className="grid min-w-0 gap-1">
                    <span
                      className="truncate font-semibold"
                      title={invoice.workspace_name}
                    >
                      {invoice.workspace_name}
                    </span>
                    <span
                      className="truncate text-xs text-muted"
                      title={invoice.email}
                    >
                      {invoice.email}
                    </span>
                    <span
                      className="truncate text-xs text-muted"
                      title={invoice.invoice_number ?? invoice.id}
                    >
                      {invoice.invoice_number
                        ? `№ ${invoice.invoice_number}`
                        : `ID ${invoice.id.slice(0, 8)}`}
                    </span>
                  </span>
                  <span className="col-start-1 row-start-2 grid gap-1 tabular-nums sm:col-auto sm:row-auto">
                    <span className="font-semibold">
                      {money(terms.amount_kopecks, locale)}
                    </span>
                    <span className="text-xs text-muted">
                      {t("operation.package", {
                        contacts: terms.contacts.toLocaleString(locale),
                        days: terms.duration_days,
                      })}
                    </span>
                  </span>
                  <span className="col-span-2 row-start-2 text-xs text-muted tabular-nums sm:col-auto sm:row-auto sm:text-sm">
                    {dateTime(invoice.created_at, locale)}
                  </span>
                  <span className="col-start-2 row-start-1 sm:col-auto sm:row-auto">
                    <InvoiceStatus status={invoice.status} />
                  </span>
                  <ChevronRight
                    className="col-start-3 row-start-1 size-4 text-muted sm:col-auto sm:row-auto"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </>
        )}
      </Results>
      {selected && (
        <InvoiceDetails
          key={selected.id}
          scope={scope}
          invoice={selected}
          onClose={() => setSelected(undefined)}
          onPay={onPay}
          onAccount={onAccount}
        />
      )}
    </div>
  );
}

function InvoiceDetails({
  scope,
  invoice,
  onPay,
  onAccount,
  onClose,
}: Props & {
  invoice: AdminBillingInvoice;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const locale = i18n.resolvedLanguage;
  const update = useUpdateInvoice(scope, invoice.id);
  const [mode, setMode] = useState<"details" | "issue" | "cancel">("details");
  const [issue, setIssue] = useState<OperationError | null>(null);
  const editable = invoice.status === "new" || invoice.status === "issued";
  const pending = update.isPending;

  function submit(input: AdminBillingInvoiceUpdate) {
    if (pending) return;
    update.mutate(input, {
      onSuccess: () => {
        toast.success(
          t(
            input.status === "issued" ? "payments.issued" : "payments.canceled",
          ),
        );
        onClose();
      },
    });
  }

  function back() {
    setIssue(null);
    update.reset();
    setMode("details");
  }

  function prepareIssue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const terms = readInvoice(form);
    if (typeof terms === "string") return setIssue(terms);
    submit({
      status: "issued",
      expected_status: "new",
      ...terms,
      note: formString(form, "comment") || null,
    });
  }

  const error = issue
    ? t(`operation.errors.${issue}`)
    : update.isError
      ? t(`payments.error.${billingError(update.error)}`)
      : null;
  if (mode === "issue") {
    return (
      <SideDrawer
        wide
        className="sm:max-w-[600px]"
        title={t("operation.issueTitle")}
        description={invoice.workspace_name}
        closeLabel={t("ai.close")}
        onClose={onClose}
        busy={pending}
      >
        <form
          className="shrink-0 space-y-4"
          onChange={() => {
            setIssue(null);
            if (update.isError) update.reset();
          }}
          onSubmit={prepareIssue}
        >
          <InvoiceBreakdown invoice={invoice} />
          <p className="text-sm leading-5 text-muted">
            {t("operation.issueHint")}
          </p>
          <fieldset disabled={pending} className="min-w-0 space-y-4">
            <InvoiceFields invoice={invoice} />
            <OperationComment label={t("operation.note")} />
          </fieldset>
          {error && (
            <p className="text-sm text-danger" role="alert">
              {error}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="outline" disabled={pending} onClick={back}>
              {t("payments.back")}
            </Button>
            <Button type="submit" disabled={pending}>
              {t(pending ? "operation.saving" : "operation.saveInvoice")}
            </Button>
          </div>
        </form>
      </SideDrawer>
    );
  }

  return (
    <SideDrawer
      title={t("payments.invoice")}
      headingStatus={<InvoiceStatus status={invoice.status} />}
      description={t("payments.requestDate", {
        date: `${dateTime(invoice.created_at, locale)} · ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
      })}
      closeLabel={t("ai.close")}
      onClose={onClose}
      busy={pending}
      footer={
        editable && (
          <div className="space-y-3">
            {error && (
              <p className="text-sm text-danger" role="alert">
                {error}
              </p>
            )}
            {mode === "details" ? (
              <div className="grid gap-2">
                {invoice.status === "new" && (
                  <>
                    <p className="text-sm leading-5 text-muted">
                      {t("operation.issueOptional")}
                    </p>
                    <Button onClick={() => setMode("issue")}>
                      {t("payments.issue")}
                    </Button>
                  </>
                )}
                <Button
                  variant={invoice.status === "new" ? "outline" : "primary"}
                  onClick={() => {
                    onClose();
                    onPay(invoice);
                  }}
                >
                  {t("operation.confirm.payment")}
                </Button>
                <Button
                  variant="ghost"
                  className="text-danger"
                  onClick={() => setMode("cancel")}
                >
                  {t("payments.cancelInvoice")}
                </Button>
              </div>
            ) : (
              <>
                <p className="text-sm leading-5 text-muted" role="alert">
                  {t("payments.cancelHint")}
                </p>
                <div className="flex flex-wrap justify-end gap-2">
                  <Button variant="outline" disabled={pending} onClick={back}>
                    {t("payments.back")}
                  </Button>
                  <Button
                    variant="danger"
                    disabled={pending}
                    onClick={() =>
                      submit({
                        status: "canceled",
                        expected_status:
                          invoice.status === "issued" ? "issued" : "new",
                      })
                    }
                  >
                    {t(pending ? "operation.saving" : "payments.confirmCancel")}
                  </Button>
                </div>
              </>
            )}
          </div>
        )
      }
    >
      <div className="space-y-5 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="min-w-0 font-semibold wrap-anywhere">
            {invoice.workspace_name}
          </h3>
          <Button
            size="sm"
            variant="outline"
            disabled={pending}
            onClick={() => {
              onClose();
              onAccount(invoice.workspace_id);
            }}
          >
            {t("payments.openAccount")}
          </Button>
        </div>
        <InvoiceBreakdown invoice={invoice} />
        <dl className="space-y-4">
          {invoice.invoice_number && (
            <div>
              <dt className="text-xs text-muted">
                {t("payments.invoiceNumber")}
              </dt>
              <dd className="mt-1 wrap-anywhere">{invoice.invoice_number}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs text-muted">{t("payments.customer")}</dt>
            <dd className="mt-1 grid gap-1 wrap-anywhere">
              <span>{invoice.email}</span>
              <span>{invoice.phone}</span>
              {invoice.telegram && <span>Telegram · {invoice.telegram}</span>}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">{t("payments.invoiceId")}</dt>
            <dd className="mt-1 font-mono text-xs wrap-anywhere">
              {invoice.id}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">{t("payments.accountId")}</dt>
            <dd className="mt-1 font-mono text-xs wrap-anywhere">
              {invoice.workspace_id}
            </dd>
          </div>
        </dl>
      </div>
    </SideDrawer>
  );
}
