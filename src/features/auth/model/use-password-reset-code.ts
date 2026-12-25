import axios from "axios";
import { useState } from "react";

import { requestPasswordReset } from "../api/auth-api";
import {
  readEmailVerificationCooldown,
  startEmailVerificationCooldown,
} from "./email-verification-cooldown";
import { useCooldown } from "./use-cooldown";

const cooldownKey = (email: string) => `reset:${email}`;

/** Requests a password reset code and tracks when another one can be sent. */
export function usePasswordResetCode(email: string) {
  const [deadline, setDeadline] = useState(
    () => readEmailVerificationCooldown(cooldownKey(email))?.deadline,
  );
  const [error, setError] = useState<"tryLater" | "requestFailed" | null>(null);
  const [sending, setSending] = useState(false);
  const cooldown = useCooldown(deadline);

  async function sendCode(recipient: string) {
    if (sending) return false;
    setSending(true);
    setError(null);
    try {
      await requestPasswordReset(recipient);
      setDeadline(
        startEmailVerificationCooldown(cooldownKey(recipient)).deadline,
      );
      return true;
    } catch (failure) {
      setError(
        axios.isAxiosError(failure) && failure.response?.status === 429
          ? "tryLater"
          : "requestFailed",
      );
      return false;
    } finally {
      setSending(false);
    }
  }

  return { cooldown, error, sendCode, sending };
}
