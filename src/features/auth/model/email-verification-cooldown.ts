const cooldownSeconds = 60;
const storageKey = "neira.emailVerificationResend";

let lastCooldown: { email: string; deadline: number } | undefined;

export function startEmailVerificationCooldown(email: string) {
  const deadline = Date.now() + cooldownSeconds * 1000;
  lastCooldown = { email, deadline };
  try {
    sessionStorage.setItem(`${storageKey}:${email}`, String(deadline));
  } catch {
    // Keep the cooldown in memory if this tab cannot use session storage.
  }
  return deadline;
}

export function readEmailVerificationDeadline(email: string) {
  try {
    const deadline = Number(sessionStorage.getItem(`${storageKey}:${email}`));
    return Number.isFinite(deadline) ? deadline : 0;
  } catch {
    return lastCooldown?.email === email ? lastCooldown.deadline : 0;
  }
}

export function emailVerificationCooldownRemaining(deadline: number) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}
