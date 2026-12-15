import { useCallback, useState } from "react";

import type {
  ClientAddressing,
  CommunicationTone,
} from "../api/onboarding-api";
import type {
  AgentTask,
  CommunicationLanguage,
  OnboardingChannel,
} from "./constants";

export type OnboardingDraft = {
  agentName: string;
  agentTasks: AgentTask[];
  clientAddressing: ClientAddressing;
  communicationTone: CommunicationTone;
  communicationLanguage: CommunicationLanguage;
  channels: OnboardingChannel[];
};

const EMPTY_DRAFT: OnboardingDraft = {
  agentName: "",
  agentTasks: [],
  clientAddressing: "formal",
  communicationTone: "business",
  communicationLanguage: "client_language",
  channels: [],
};

const storageKey = (scope: string) => `neira.onboarding-draft.${scope}`;

function readDraft(scope: string): OnboardingDraft {
  try {
    const raw = window.sessionStorage.getItem(storageKey(scope));
    return raw
      ? { ...EMPTY_DRAFT, ...(JSON.parse(raw) as object) }
      : EMPTY_DRAFT;
  } catch {
    return EMPTY_DRAFT;
  }
}

/** Wizard fields the server stores only at completion survive a page reload. */
export function useOnboardingDraft(scope: string) {
  const [draft, setDraft] = useState(() => readDraft(scope));

  const update = useCallback(
    (changes: Partial<OnboardingDraft>) => {
      setDraft((current) => {
        const next = { ...current, ...changes };
        try {
          window.sessionStorage.setItem(
            storageKey(scope),
            JSON.stringify(next),
          );
        } catch {
          // The draft stays in memory when storage is unavailable.
        }
        return next;
      });
    },
    [scope],
  );

  const reset = useCallback(() => {
    try {
      window.sessionStorage.removeItem(storageKey(scope));
    } catch {
      // Nothing stored.
    }
    setDraft(EMPTY_DRAFT);
  }, [scope]);

  return { draft, update, reset };
}
