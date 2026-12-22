import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

export function AuthAlert({ children }: { children: ReactNode }) {
  return (
    <p
      className="flex gap-2 rounded-xl bg-danger-soft px-3.5 py-3 text-[13px] leading-4 text-danger"
      role="alert"
    >
      <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
      {children}
    </p>
  );
}

export function AuthFieldError({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <p
      className="flex gap-1.5 pl-1 text-xs leading-4 text-danger"
      id={id}
      role="alert"
    >
      <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
