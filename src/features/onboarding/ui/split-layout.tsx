import {
  useContext,
  useEffect,
  useState,
  type FormEventHandler,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import { NUMBERED_STEPS, type OnboardingStep } from "../model/constants";
import { StepHeading } from "./form-parts";
import { StepDirectionContext } from "./step-direction";

const GRADIENT_CYCLE_MS = 10_000;

const getProgress = (step: OnboardingStep | null) => {
  const index = step ? NUMBERED_STEPS.indexOf(step) : -1;
  return index === -1 ? 0 : ((index + 1) / NUMBERED_STEPS.length) * 100;
};

export function SplitLayout({
  step,
  title,
  description,
  onSubmit,
  children,
  footer,
  aside,
}: {
  step: OnboardingStep;
  title: string;
  description: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
  footer: ReactNode;
  aside: ReactNode;
}) {
  const { t } = useTranslation("onboarding");
  const { direction, fromStep } = useContext(StepDirectionContext);
  const current = NUMBERED_STEPS.indexOf(step) + 1;
  const progress = getProgress(step);
  const [shownProgress, setShownProgress] = useState(() =>
    getProgress(fromStep),
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShownProgress(progress));
    return () => cancelAnimationFrame(frame);
  }, [progress]);

  return (
    <div className="grid md:h-[620px] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <form
        className="relative flex min-h-0 flex-col p-5 pt-6 sm:p-6"
        noValidate
        onSubmit={onSubmit}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-ob-track">
          <div
            className="h-full bg-[linear-gradient(90deg,#A670F8,#853FEF)] transition-[width] duration-700 ease-out"
            style={{ width: `${shownProgress}%` }}
          />
        </div>

        <p className="mb-4 text-xs text-ob-subtle">
          {t("progress", { current, total: NUMBERED_STEPS.length })}
        </p>

        <div
          className={cn(
            "flex min-h-0 flex-1 flex-col",
            direction === "back"
              ? "ob-animate-step-back"
              : "ob-animate-step-forward",
          )}
        >
          <StepHeading description={description} title={title} />
          <div className="-mx-1 mt-6 min-h-0 flex-1 space-y-5 overflow-y-auto px-1 pb-5">
            {children}
          </div>
        </div>

        <div className="border-t border-white/6 pt-5">{footer}</div>
      </form>

      <SplitAside>{aside}</SplitAside>
    </div>
  );
}

export function SplitAside({ children }: { children: ReactNode }) {
  const [gradientDelay] = useState(
    () => `-${Date.now() % GRADIENT_CYCLE_MS}ms`,
  );

  return (
    <div
      className="ob-animate-gradient-shift relative hidden flex-col items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#210A4E,#6731D3,#210A4E,#6731D3)] p-6 md:flex"
      style={{ animationDelay: gradientDelay }}
    >
      <div className="ob-animate-pop-in flex w-full flex-col items-center">
        {children}
      </div>
    </div>
  );
}
