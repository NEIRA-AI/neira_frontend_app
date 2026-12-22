import { CheckCircle } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import type { OnboardingCompletion } from "../../api/onboarding-api";
import botImage from "../../assets/onboarding-bot.png";
import { siteHost } from "../../model/constants";
import type { OnboardingDraft } from "../../model/onboarding-draft";
import { CHANNEL_ICONS } from "../channel-icons";
import { ExampleChat } from "../example-chat";
import { NoticeBox } from "../form-parts";
import { Button } from "../kit";
import { SiteFavicon } from "../site-favicon";
import { SplitAside } from "../split-layout";

function SummaryRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 text-sm">
      <span className="text-ob-placeholder">{label}</span>
      <span className="flex min-w-0 items-center gap-1.5 text-right font-semibold">
        {children}
      </span>
    </div>
  );
}

export function DoneStep({
  result,
  summary,
  onOpenAgent,
}: {
  result: OnboardingCompletion;
  summary: OnboardingDraft;
  onOpenAgent: () => void;
}) {
  const { t } = useTranslation("onboarding");
  const agentName = result.agent.name || summary.agentName;
  const hostname = siteHost(result.onboarding.site_url);
  const [firstChannel, ...otherChannels] = summary.channels;
  const [firstTask, ...otherTasks] = summary.agentTasks;

  return (
    <div className="grid md:h-[620px] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="flex min-h-0 flex-col p-5 pt-6 sm:p-6">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "relative flex size-10 shrink-0 items-center justify-center rounded-full",
              hostname ? "bg-white" : "bg-[#A670F8]/30",
            )}
          >
            {hostname ? (
              <SiteFavicon className="size-5" hostname={hostname} />
            ) : (
              <img alt="" className="size-7" draggable={false} src={botImage} />
            )}
            <CheckCircle
              className="absolute -right-0.5 -bottom-0.5 size-4 rounded-full bg-ob-surface text-[#22C55E]"
              weight="fill"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{agentName}</p>
            <p className="truncate text-xs text-ob-muted">
              {hostname || t("preview.companyPlaceholder")}
            </p>
          </div>
        </div>

        <h2 className="mt-5 text-2xl font-bold">{t("done.title")}</h2>
        <p className="mt-3 text-sm text-ob-muted">{t("done.description")}</p>

        <div className="mt-5 divide-y divide-white/6 rounded-xl bg-ob-field px-4">
          <SummaryRow label={t("done.summary.knows")}>
            {hostname
              ? t("done.summary.knowsSite", { host: hostname })
              : t("done.summary.knowsProfile")}
          </SummaryRow>
          <SummaryRow label={t("done.summary.goal")}>
            {firstTask ? t(`done.goals.${firstTask}`) : "—"}
            {otherTasks.length > 0 && (
              <span className="text-ob-muted">+{otherTasks.length}</span>
            )}
          </SummaryRow>
          <SummaryRow label={t("done.summary.channel")}>
            {firstChannel ? (
              <>
                <img
                  alt=""
                  className="size-4"
                  src={CHANNEL_ICONS[firstChannel]}
                />
                <span className="truncate">
                  {t(`channelNames.${firstChannel}`)}
                </span>
                {otherChannels.length > 0 && (
                  <span className="text-ob-muted">+{otherChannels.length}</span>
                )}
              </>
            ) : (
              <span className="font-normal text-ob-muted">
                {t("done.summary.noChannel")}
              </span>
            )}
          </SummaryRow>
          <SummaryRow label={t("done.summary.style")}>
            {t(`done.addressing.${summary.clientAddressing}`)} •{" "}
            {t(`done.tone.${summary.communicationTone}`)}
          </SummaryRow>
        </div>

        {result.onboarding.warnings.length > 0 && (
          <div className="mt-4">
            <NoticeBox>
              {result.onboarding.warnings.map((warning) => (
                <p className="text-xs" key={warning}>
                  {warning}
                </p>
              ))}
            </NoticeBox>
          </div>
        )}

        <div className="mt-auto pt-6">
          <Button className="w-full" onClick={onOpenAgent}>
            {t("done.test", { name: agentName })}
          </Button>
        </div>
      </div>

      <SplitAside>
        <ExampleChat
          agentId={result.agent.id}
          agentName={agentName}
          task={firstTask ?? null}
        />
      </SplitAside>
    </div>
  );
}
