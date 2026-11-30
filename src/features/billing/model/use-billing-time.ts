import { useEffect, useState } from "react";

export function useBillingTime(expiresAt: number) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    let timeout: number;
    function schedule() {
      const remaining = expiresAt - Date.now();
      const delay = remaining > 0 ? Math.min(remaining, 60_000) : 60_000;
      timeout = window.setTimeout(() => {
        setNow(Date.now());
        schedule();
      }, delay);
    }
    schedule();
    return () => window.clearTimeout(timeout);
  }, [expiresAt]);

  return now;
}
