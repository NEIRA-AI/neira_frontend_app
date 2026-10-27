import { useEffect, useState } from "react";

export function useAgentStatusToast() {
  const [statusToast, setStatusToast] = useState<{
    active: boolean;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!statusToast) return;
    const timeout = window.setTimeout(() => setStatusToast(null), 4500);
    return () => window.clearTimeout(timeout);
  }, [statusToast]);

  return { statusToast, setStatusToast };
}
