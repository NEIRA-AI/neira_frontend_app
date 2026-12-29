import { cn } from "@/shared/lib/cn";

const colors = [
  "bg-action text-action-ink",
  "bg-info text-surface",
  "bg-success text-surface",
  "bg-warning text-surface",
  "bg-ink-70 text-surface",
] as const;

/** Workspaces have no uploaded logo: the initial and a color stable per id. */
export function WorkspaceLogo({
  id,
  name,
  className,
}: {
  id: string;
  name: string;
  className?: string;
}) {
  const hash = Array.from(id).reduce(
    (sum, character) => sum + (character.codePointAt(0) ?? 0),
    0,
  );

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center font-semibold",
        colors[hash % colors.length],
        className,
      )}
    >
      {Array.from(name.trim())[0]?.toLocaleUpperCase() ?? "?"}
    </span>
  );
}
