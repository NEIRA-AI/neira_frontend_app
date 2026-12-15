import { useState } from "react";

import { useAuth } from "@/features/auth";

import type { OnboardingSnapshot } from "../api/onboarding-api";
import { useCurrentOnboarding } from "../model/use-current-onboarding";
import { OnboardingFlow } from "./onboarding-flow";

type GateSession = {
  scope: string;
  initial: OnboardingSnapshot | null;
  closed: boolean;
};

/** Offer guided setup to managers of a workspace without agents. */
export function OnboardingGate() {
  const { user, workspaceId } = useAuth();
  const scope = `${user?.id ?? ""}.${workspaceId ?? ""}`;
  const current = useCurrentOnboarding();
  const [session, setSession] = useState<GateSession | null>(null);

  // The dialog stays open through the final step even after the cached state
  // stops offering setup; another workspace starts a new session.
  if (current.data?.offered && session?.scope !== scope) {
    setSession({ scope, initial: current.data.onboarding, closed: false });
  }
  if (!session || session.scope !== scope || session.closed) return null;

  return (
    <OnboardingFlow
      initialSnapshot={session.initial}
      key={scope}
      onClose={() => setSession({ ...session, closed: true })}
    />
  );
}
