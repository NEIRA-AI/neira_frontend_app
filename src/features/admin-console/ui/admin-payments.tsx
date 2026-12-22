import { useTranslation } from "react-i18next";

import { Card } from "@/shared/ui/card";

export function AdminPayments() {
  const { t } = useTranslation("adminConsole");

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="text-xl font-semibold">{t("navigation.payments")}</h2>
    </Card>
  );
}
