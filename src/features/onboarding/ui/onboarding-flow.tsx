import { useState } from "react";
import { useTranslation } from "react-i18next";
import { generatePath, useNavigate } from "react-router";

import { ROUTES } from "@/shared/config/routes";

import type { OnboardingSnapshot } from "../api/onboarding-api";
import type { OnboardingStep } from "../model/constants";
import { useOnboardingFlow } from "../model/use-onboarding-flow";
import { ExitOnboardingDialog } from "./exit-onboarding-dialog";
import { OnboardingShell } from "./onboarding-shell";
import { StepDirectionContext } from "./step-direction";
import { BasicsStep } from "./steps/basics-step";
import { BusinessStep } from "./steps/business-step";
import { ChannelsStep } from "./steps/channels-step";
import { DoneStep } from "./steps/done-step";
import { SiteStep } from "./steps/site-step";
import { WelcomeStep } from "./steps/welcome-step";

const shellSize = (step: OnboardingStep) =>
  step === "welcome" ? "sm" : "split";

export function OnboardingFlow({
  initialSnapshot,
  onClose,
}: {
  initialSnapshot: OnboardingSnapshot | null;
  onClose: () => void;
}) {
  const { t } = useTranslation("onboarding");
  const navigate = useNavigate();
  const flow = useOnboardingFlow(initialSnapshot, (task) =>
    t(`agent.aimTemplates.${task}`),
  );
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
  const [fromStep, setFromStep] = useState<OnboardingStep | null>(null);
  const [shownStep, setShownStep] = useState(flow.step);
  if (shownStep !== flow.step) {
    setFromStep(shownStep);
    setShownStep(flow.step);
  }
  const { step, processing } = flow;
  const error = flow.error ? t(`errorsExtra.${flow.error}`) : null;

  const requestClose = () => {
    if (step === "done") onClose();
    else setIsExitDialogOpen(true);
  };

  const confirmExit = async () => {
    setIsExitDialogOpen(false);
    if (await flow.dismiss()) onClose();
  };

  const openAgent = () => {
    const agentId = flow.result?.agent.id;
    onClose();
    void navigate(
      agentId
        ? generatePath(ROUTES.AGENT_SECTION, {
            agentId,
            agentSection: "prompt",
          })
        : ROUTES.AGENTS,
    );
  };

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return <WelcomeStep onNext={() => flow.goTo("basics")} />;
      case "basics":
        return (
          <BasicsStep
            defaultName={flow.draft.agentName}
            defaultTasks={flow.draft.agentTasks}
            onSubmit={flow.submitBasics}
          />
        );
      case "site":
        return (
          <SiteStep
            draft={flow.draft}
            error={error}
            initialSiteUrl={flow.snapshot ? flow.snapshot.site_url : undefined}
            isSubmitting={processing === "site"}
            onBack={() => flow.goTo("basics")}
            onSubmit={flow.submitSite}
          />
        );
      case "business":
        return (
          flow.snapshot && (
            <BusinessStep
              error={error}
              isSubmitting={processing === "business"}
              onBack={() => flow.goTo("site")}
              onSubmit={flow.submitBusiness}
              snapshot={flow.snapshot}
            />
          )
        );
      case "channels":
        return (
          <ChannelsStep
            defaultChannels={flow.draft.channels}
            error={error}
            isSubmitting={processing === "complete"}
            onBack={() => flow.goTo("business")}
            onSubmit={flow.submitChannels}
          />
        );
      case "done":
        return (
          flow.result &&
          flow.summary && (
            <DoneStep
              onOpenAgent={openAgent}
              result={flow.result}
              summary={flow.summary}
            />
          )
        );
    }
  };

  return (
    <OnboardingShell
      closable={!processing}
      onClose={requestClose}
      size={shellSize(step)}
      title={t("dialogTitle")}
    >
      <StepDirectionContext.Provider
        value={{ direction: flow.direction, fromStep }}
      >
        {step === "welcome" || step === "done" ? (
          <div className="ob-animate-pop-in" key={step}>
            {renderStep()}
          </div>
        ) : (
          <div key={step}>{renderStep()}</div>
        )}
      </StepDirectionContext.Provider>
      <ExitOnboardingDialog
        onCancel={() => setIsExitDialogOpen(false)}
        onConfirm={() => void confirmExit()}
        open={isExitDialogOpen}
      />
    </OnboardingShell>
  );
}
