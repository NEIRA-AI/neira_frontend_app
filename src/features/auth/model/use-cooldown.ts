import { useEffect, useState } from "react";

import { emailVerificationCooldownRemaining } from "./email-verification-cooldown";

/** Seconds left until the deadline, updated every second. */
export function useCooldown(deadline?: number) {
  const [, tick] = useState(0);

  useEffect(() => {
    if (!emailVerificationCooldownRemaining(deadline)) return;
    const interval = window.setInterval(() => {
      tick((count) => count + 1);
      if (!emailVerificationCooldownRemaining(deadline)) {
        window.clearInterval(interval);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [deadline]);

  return emailVerificationCooldownRemaining(deadline);
}
