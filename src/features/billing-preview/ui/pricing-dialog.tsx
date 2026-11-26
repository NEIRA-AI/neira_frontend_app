import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { priceTiers, rubles } from "../model/preview";
import { BillingDialog } from "./billing-dialog";

export function PricingDialog({
  onClose,
  onHelp,
}: {
  onClose: () => void;
  onHelp: () => void;
}) {
  const { t, i18n } = useTranslation("billingPreview");
  const locale = i18n.resolvedLanguage ?? "ru";
  const number = new Intl.NumberFormat(locale);
  return (
    <BillingDialog
      description={t("pricing.description")}
      onClose={onClose}
      title={t("pricing.title")}
      wide
    >
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-info-soft px-4 py-3">
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium">{t("pricing.custom.title")}</p>
          <p className="text-xs leading-5">{t("pricing.custom.description")}</p>
        </div>
        <Button onClick={onHelp} size="sm">
          {t("pricing.custom.action")}
        </Button>
      </div>
      <div className="mt-5 overflow-x-auto rounded-xl bg-subtle/40">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-subtle">
            <tr>
              <th className="px-4 py-3 font-medium">
                {t("pricing.columns.contacts")}
              </th>
              <th className="px-4 py-3 text-right font-medium">
                {t("pricing.columns.pricePerContact")}
              </th>
              <th className="px-4 py-3 text-right font-medium">
                {t("pricing.columns.total")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-muted-strong">
            {priceTiers.map((tier) => (
              <tr key={tier.minimum}>
                <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                  {number.format(tier.minimum)}
                  {tier.maximum ? ` – ${number.format(tier.maximum)}` : "+"}
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">
                  {rubles(tier.price, locale)}
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">
                  {tier.maximum
                    ? `${rubles(tier.minimum * tier.price, locale)} – ${rubles(tier.maximum * tier.price, locale)}`
                    : t("pricing.fromAmount", {
                        amount: rubles(tier.minimum * tier.price, locale),
                      })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BillingDialog>
  );
}
