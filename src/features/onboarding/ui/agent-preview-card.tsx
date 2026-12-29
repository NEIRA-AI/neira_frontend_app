import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import botImage from "@/shared/assets/neira-bot.png";

export type AgentPreviewSection = {
  icon: Icon;
  label: string;
  content: ReactNode;
};

export function AgentPreviewCard({
  name,
  subtitle,
  description,
  sections,
}: {
  name: string;
  subtitle?: string;
  description?: ReactNode;
  sections?: AgentPreviewSection[];
}) {
  return (
    <div className="w-full rounded-xl border border-white/10 bg-white/6 p-4 text-white shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#A670F8]/30">
          <img alt="" className="size-6" src={botImage} />
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{name}</p>
          {subtitle && (
            <p className="truncate text-xs text-white/60">{subtitle}</p>
          )}
        </div>
      </div>

      {description && (
        <div className="mt-4 text-xs leading-relaxed text-white/80">
          {description}
        </div>
      )}

      {sections && sections.length > 0 && (
        <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
          {sections.map(({ icon: SectionIcon, label, content }) => (
            <div className="space-y-1.5" key={label}>
              <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-white/60 uppercase">
                <SectionIcon className="size-3" />
                {label}
              </p>
              <div className="text-xs leading-relaxed text-white/90">
                {content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PreviewChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-[#A670F8] bg-[#A670F8]/20 px-2 py-1 text-[11px] text-white">
      {children}
    </span>
  );
}
