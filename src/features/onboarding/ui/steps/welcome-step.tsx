import { Gift } from "@phosphor-icons/react";
import { Trans, useTranslation } from "react-i18next";

import { Button } from "../kit";
import { RobotIllustration } from "../robot-illustration";

export function WelcomeStep({ onNext }: { onNext: () => void }) {
  const { t } = useTranslation("onboarding");

  return (
    <div className="flex flex-col items-center pt-6 text-center">
      <RobotIllustration />
      <h2 className="mt-8 text-2xl font-bold">{t("welcome.title")}</h2>
      <p className="mt-2 max-w-[360px] text-sm text-ob-muted">
        {t("welcome.description")}
      </p>
      <div className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(90deg,#AE7EFF4D,#7C3AED4D)] px-4 py-3 text-sm text-white">
        <Gift className="size-4 shrink-0" weight="duotone" />
        <span>
          <Trans components={{ b: <b /> }} i18nKey="welcome.trial" t={t} />
        </span>
      </div>
      <Button className="mt-8 w-full" onClick={onNext}>
        {t("welcome.cta")}
      </Button>
    </div>
  );
}
