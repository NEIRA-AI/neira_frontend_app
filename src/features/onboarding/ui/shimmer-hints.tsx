import { useEffect, useState } from "react";

import { cn } from "@/shared/lib/cn";

const HINT_INTERVAL_MS = 4000;

export function ShimmerHints({
  hints,
  className,
}: {
  hints: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (hints.length < 2) return;
    const timer = setInterval(
      () => setIndex((current) => Math.min(current + 1, hints.length - 1)),
      HINT_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [hints.length]);

  return (
    <p
      aria-live="polite"
      className={cn("ob-animate-text-shimmer text-center text-xs", className)}
    >
      {hints[index]}
    </p>
  );
}
