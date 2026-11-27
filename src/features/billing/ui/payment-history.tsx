import { CreditCard } from "lucide-react";
import { useId } from "react";
import { useTranslation } from "react-i18next";

export function PaymentHistory() {
  const { t } = useTranslation("billing");
  const id = useId();
  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2 className="text-base font-semibold" id={id}>
        {t("history.title")}
      </h2>
      <div className="overflow-hidden rounded-2xl bg-surface p-4">
        <table aria-labelledby={id} className="w-full table-fixed text-sm">
          <thead className="hidden bg-subtle sm:table-header-group">
            <tr>
              <th
                className="rounded-l-xl px-2 py-3 text-left font-normal"
                scope="col"
              >
                {t("history.columns.date")}
              </th>
              <th className="px-2 py-3 text-right font-normal" scope="col">
                {t("history.columns.contacts")}
              </th>
              <th className="px-2 py-3 text-right font-normal" scope="col">
                {t("history.columns.amount")}
              </th>
              <th
                className="rounded-r-xl py-3 pr-10 pl-2 text-left font-normal"
                scope="col"
              >
                {t("history.columns.status")}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4}>
                <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 px-5 text-center">
                  <span className="rounded-xl bg-brand-soft p-3">
                    <CreditCard
                      aria-hidden="true"
                      className="size-6 text-brand-strong"
                    />
                  </span>
                  <div className="space-y-2">
                    <p className="text-base font-semibold">
                      {t("history.empty.title")}
                    </p>
                    <p className="text-xs leading-5 text-muted">
                      {t("history.empty.descriptionFirst")}
                      <br />
                      {t("history.empty.descriptionSecond")}
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
