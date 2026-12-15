import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

import { Label } from "./kit";

export function Field({
  label,
  htmlFor,
  hint,
  optional,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  optional?: string;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="flex items-baseline gap-1.5" htmlFor={htmlFor}>
        {label}
        {optional && (
          <span className="text-xs font-normal text-ob-muted">{optional}</span>
        )}
      </Label>
      {children}
      {error ? (
        <p className="text-xs text-red-500">{error}</p>
      ) : (
        hint && <p className="text-xs text-ob-muted">{hint}</p>
      )}
    </div>
  );
}

export function StepHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-1.5">
      <h2 className="text-xl leading-tight font-bold">{title}</h2>
      {description && <p className="text-sm text-ob-muted">{description}</p>}
    </div>
  );
}

export function NoticeBox({
  children,
  tone = "warning",
}: {
  children: ReactNode;
  tone?: "warning" | "error";
}) {
  return (
    <div
      className={cn(
        "flex gap-2.5 rounded-xl border px-3 py-2.5 text-sm",
        tone === "warning"
          ? "border-orange-500/25 bg-orange-500/10 text-orange-200"
          : "border-red-500/30 bg-red-500/10 text-red-500",
      )}
      role={tone === "error" ? "alert" : "status"}
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0" />
      <div className="space-y-1">{children}</div>
    </div>
  );
}
