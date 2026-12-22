const cooldownSeconds = 60;
const storageKey = "neira.emailVerificationResend";
const hourlyLimitPrefix = "hourly:";

type ResendCooldown = { deadline: number; hourlyLimit: boolean };

let lastCooldown: { email: string; cooldown: ResendCooldown } | undefined;

export function startEmailVerificationCooldown(
  email: string,
  retryAfterSeconds = cooldownSeconds,
  hourlyLimit = false,
) {
  const deadline = Date.now() + retryAfterSeconds * 1000;
  const cooldown = { deadline, hourlyLimit };
  lastCooldown = { email, cooldown };
  try {
    const stored = hourlyLimit
      ? `${hourlyLimitPrefix}${deadline}`
      : String(deadline);
    sessionStorage.setItem(`${storageKey}:${email}`, stored);
  } catch {
    // The timer is still available in memory when storage is disabled.
  }
  return cooldown;
}

export function readEmailVerificationCooldown(email: string) {
  if (lastCooldown?.email === email) return lastCooldown.cooldown;
  try {
    const stored = sessionStorage.getItem(`${storageKey}:${email}`);
    if (!stored) return;
    const hourlyLimit = stored.startsWith(hourlyLimitPrefix);
    const deadline = Number(
      hourlyLimit ? stored.slice(hourlyLimitPrefix.length) : stored,
    );
    if (Number.isFinite(deadline)) return { deadline, hourlyLimit };
  } catch {
    // Storage can be disabled or inaccessible in this tab.
  }
}

export function emailVerificationCooldownRemaining(deadline = 0) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}
