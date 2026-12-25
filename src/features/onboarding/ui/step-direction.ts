import { createContext } from "react";

import type { OnboardingStep, StepDirection } from "../model/constants";

export const StepDirectionContext = createContext<{
  direction: StepDirection;
  fromStep: OnboardingStep | null;
}>({ direction: "forward", fromStep: null });
