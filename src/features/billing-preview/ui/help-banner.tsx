import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import gear from "../assets/gear.png";

export function HelpBanner({ onOpen }: { onOpen: () => void }) {
  const { t } = useTranslation("billingPreview");
  return (
    <section className="relative flex min-h-[212px] flex-1 flex-col justify-between gap-5 overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_140%_150%_at_0%_100%,#5b27b4_0%,#1b192c_70%)] px-4 py-5 text-on-dark">
      <div className="relative z-10 max-w-[60%] space-y-2">
        <h2 className="text-xl font-bold">{t("helpBanner.title")}</h2>
        <p className="text-[13px] leading-5">{t("helpBanner.description")}</p>
      </div>
      <Button
        className="relative z-10 w-fit rounded-[10px] bg-avatar-control text-avatar-control-ink hover:bg-avatar-control/90"
        onClick={onOpen}
        size="sm"
        variant="ghost"
      >
        {t("helpBanner.action")}
      </Button>
      <img
        alt=""
        className="pointer-events-none absolute right-0 bottom-0 h-[212px] w-[123px] object-contain object-bottom"
        src={gear}
      />
    </section>
  );
}
