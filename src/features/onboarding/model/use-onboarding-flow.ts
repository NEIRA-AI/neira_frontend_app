import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { useAuth } from "@/features/auth";

import {
  cancelOnboarding,
  completeOnboarding,
  onboardingErrorKey,
  saveOnboardingBusiness,
  startOnboarding,
  updateOnboardingSource,
  type AgentSpecification,
  type OnboardingBusinessInput,
  type OnboardingCompletion,
  type OnboardingCurrent,
  type OnboardingErrorKey,
  type OnboardingSnapshot,
} from "../api/onboarding-api";
import {
  STEP_ORDER,
  stepForSnapshot,
  type StepDirection,
  type OnboardingChannel,
  type OnboardingStep,
} from "./constants";
import { useOnboardingDraft, type OnboardingDraft } from "./onboarding-draft";
import { onboardingKey } from "./use-current-onboarding";

type Processing = "site" | "business" | "complete" | "cancel" | null;
export type SiteValues = Pick<
  OnboardingDraft,
  "clientAddressing" | "communicationTone" | "communicationLanguage"
> & { siteUrl: string | null };

/** One guided process: each step persists on the server before moving on. */
export function useOnboardingFlow(
  initial: OnboardingSnapshot | null,
  aimText: (task: AgentSpecification) => string,
) {
  const { user, workspaceId } = useAuth();
  const queryClient = useQueryClient();
  const scope = `${user?.id ?? ""}.${workspaceId ?? ""}`;
  const { draft, update, reset } = useOnboardingDraft(scope);
  const [snapshot, setSnapshot] = useState(initial);
  const [direction, setDirection] = useState<StepDirection>("forward");
  const [step, setStepState] = useState<OnboardingStep>(() =>
    initial && !(draft.agentName && draft.agentTasks.length)
      ? "basics"
      : stepForSnapshot(initial),
  );
  function setStep(next: OnboardingStep) {
    setDirection(
      STEP_ORDER.indexOf(next) >= STEP_ORDER.indexOf(step) ? "forward" : "back",
    );
    setStepState(next);
  }
  const [result, setResult] = useState<OnboardingCompletion | null>(null);
  const [summary, setSummary] = useState<OnboardingDraft | null>(null);
  const [processing, setProcessing] = useState<Processing>(null);
  const [error, setError] = useState<OnboardingErrorKey | null>(null);
  const key = onboardingKey(user?.id ?? "", workspaceId ?? "");

  function remember(next: OnboardingSnapshot | null) {
    setSnapshot(next);
    queryClient.setQueryData<OnboardingCurrent>(key, (current) => ({
      dismissed: current?.dismissed ?? false,
      offered: next !== null,
      onboarding: next,
    }));
  }

  async function run(
    kind: Exclude<Processing, null>,
    action: () => Promise<void>,
  ) {
    if (processing || !workspaceId) return;
    setError(null);
    setProcessing(kind);
    try {
      await action();
    } catch (failure) {
      setError(onboardingErrorKey(failure));
    } finally {
      setProcessing(null);
    }
  }

  function goTo(next: OnboardingStep) {
    setError(null);
    setStep(next);
  }

  function submitBasics(
    values: Pick<OnboardingDraft, "agentName" | "agentTasks">,
  ) {
    update(values);
    goTo(snapshot ? stepForSnapshot(snapshot) : "site");
  }

  function submitSite({ siteUrl, ...style }: SiteValues) {
    update(style);
    return run("site", async () => {
      const next =
        snapshot === null
          ? await startOnboarding(workspaceId!, {
              site_url: siteUrl,
              agent_specifications: draft.agentTasks,
            })
          : await updateOnboardingSource(workspaceId!, snapshot.id, siteUrl);
      remember(next);
      setStep(next.stage === "started" ? "site" : "business");
    });
  }

  function submitBusiness(values: OnboardingBusinessInput) {
    if (!snapshot) return;
    return run("business", async () => {
      remember(await saveOnboardingBusiness(workspaceId!, snapshot.id, values));
      setStep("channels");
    });
  }

  function submitChannels(channels: OnboardingChannel[]) {
    if (!snapshot) return;
    update({ channels });
    const tasks: AgentSpecification[] = draft.agentTasks.length
      ? draft.agentTasks
      : (snapshot.business_metadata.stage_1?.agent_specifications ?? [
          "consultant",
        ]);
    const agentAim =
      snapshot.business_metadata.stage_3?.agent_aim ||
      tasks.map(aimText).join(". ");
    return run("complete", async () => {
      const completion = await completeOnboarding(workspaceId!, snapshot.id, {
        agent_name: draft.agentName,
        agent_aim: agentAim,
        client_addressing: draft.clientAddressing,
        communication_tone: draft.communicationTone,
        communication_language: draft.communicationLanguage,
      });
      setSummary({ ...draft, channels });
      setResult(completion);
      setSnapshot(completion.onboarding);
      queryClient.setQueryData<OnboardingCurrent>(key, {
        dismissed: false,
        offered: false,
        onboarding: null,
      });
      void queryClient.invalidateQueries({
        queryKey: ["private", "agents", workspaceId],
      });
      reset();
      setStep("done");
    });
  }

  async function dismiss() {
    if (!workspaceId) return;
    setProcessing("cancel");
    try {
      queryClient.setQueryData(key, await cancelOnboarding(workspaceId));
      reset();
      void queryClient.invalidateQueries({
        queryKey: ["private", "agents", workspaceId],
      });
      return true;
    } catch (failure) {
      setError(onboardingErrorKey(failure));
      return false;
    } finally {
      setProcessing(null);
    }
  }

  return {
    direction,
    draft,
    update,
    snapshot,
    step,
    result,
    summary,
    processing,
    error,
    goTo,
    submitBasics,
    submitSite,
    submitBusiness,
    submitChannels,
    dismiss,
  };
}

export type OnboardingFlow = ReturnType<typeof useOnboardingFlow>;
