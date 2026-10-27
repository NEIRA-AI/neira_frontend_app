import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import robot from "@/shared/assets/agent-robot.png";
import { Button } from "@/shared/ui/button";

import messagesIcon from "../assets/messages.svg";

const benefits = [
  "emptyBenefitOne",
  "emptyBenefitTwo",
  "emptyBenefitThree",
] as const;

export function EmptyAgents() {
  const { t } = useTranslation("agents");

  return (
    <section className="flex min-h-[380px] w-full flex-col items-center justify-center rounded-2xl border border-agent-empty-border bg-surface px-4 py-6 text-center">
      <span className="grid size-[70px] shrink-0 place-items-center rounded-full bg-brand-soft">
        <img alt="" className="size-[56px] object-contain" src={robot} />
      </span>
      <h2 className="mt-3 text-xl font-semibold leading-6 text-ink">
        {t("emptyTitle")}
      </h2>
      <p className="mx-auto mt-2 max-w-[450px] text-sm leading-5 text-muted">
        {t("emptyDescription")}
      </p>
      <ul className="mx-auto mt-4 grid max-w-sm gap-2 text-left">
        {benefits.map((benefit) => (
          <li
            className="flex items-center gap-2 text-sm leading-5 text-muted-strong"
            key={benefit}
          >
            <img
              alt=""
              className="size-4 shrink-0 brightness-0 opacity-50 dark:brightness-100 dark:opacity-100"
              src={messagesIcon}
            />
            {t(benefit)}
          </li>
        ))}
      </ul>
      <Button
        aria-describedby="agent-creation-status"
        className="mt-5 min-h-12 w-full max-w-60"
        disabled
      >
        <Plus aria-hidden="true" className="size-4" />
        {t("createAgent")}
      </Button>
      <span className="sr-only" id="agent-creation-status">
        {t("creationUnavailable")}
      </span>
    </section>
  );
}
