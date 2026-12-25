import { CheckCircle, Circle } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

export type KnowledgeItem = {
  key: string;
  label: string;
  state: "done" | "pending" | "empty";
  weight: number;
};

export function KnowledgeChecklist({ items }: { items: KnowledgeItem[] }) {
  const { t } = useTranslation("onboarding");
  const readiness = items.reduce(
    (sum, item) => sum + (item.state === "done" ? item.weight : 0),
    0,
  );

  return (
    <div className="w-full">
      <div className="w-full rounded-xl border border-white/10 bg-[#1E1A2B]/85 p-4 text-white shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md">
        <p className="text-xs text-white/60">{t("knowledge.title")}</p>
        <ul className="mt-4 space-y-3.5">
          {items.map(({ key, label, state }) => (
            <li
              className="flex items-center justify-between gap-3 text-sm"
              key={key}
            >
              <span
                className={cn(
                  state === "done" && "text-white",
                  state === "pending" && "ob-animate-text-shimmer",
                  state === "empty" && "text-white/70",
                )}
              >
                {label}
              </span>
              {state === "done" ? (
                <CheckCircle
                  className="size-5 shrink-0 text-[#22C55E]"
                  weight="fill"
                />
              ) : (
                <Circle className="size-5 shrink-0 text-white/40" />
              )}
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/70">{t("knowledge.readiness")}</span>
            <span className="font-medium">{readiness}%</span>
          </div>
          <div
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={readiness}
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#A670F8,#7C3AED)] transition-[width] duration-500"
              style={{ width: `${readiness}%` }}
            />
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-[11px] text-white/70">
        {t("knowledge.hint")}
      </p>
    </div>
  );
}
