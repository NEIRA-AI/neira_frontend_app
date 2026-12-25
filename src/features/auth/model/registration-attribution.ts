import type { components } from "@/shared/api/generated/schema";

export type RegistrationAttribution =
  components["schemas"]["RegistrationAttributionInput"];

const STORAGE_KEY = "neira.registration-attribution";
const LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;
const QUERY_LABELS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
  "yclid",
  "site_referrer",
] as const;

type StoredAttribution = {
  capturedAt: number;
  labels: RegistrationAttribution;
};

function externalReferrer(): string | undefined {
  if (!document.referrer) return undefined;
  try {
    const referrer = new URL(document.referrer);
    return referrer.origin === window.location.origin
      ? undefined
      : document.referrer;
  } catch {
    return undefined;
  }
}

function readStored(): StoredAttribution | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const stored = JSON.parse(raw) as StoredAttribution;
    if (
      typeof stored?.capturedAt !== "number" ||
      Date.now() - stored.capturedAt > LIFETIME_MS
    ) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return stored;
  } catch {
    return null;
  }
}

/**
 * Remembers the landing labels of the visit that opened the cabinet, so they
 * survive navigation between sign-in, sign-up and invitation screens.
 */
export function captureRegistrationAttribution(search: string): void {
  const params = new URLSearchParams(search);
  const labels: RegistrationAttribution = {};
  for (const name of QUERY_LABELS) {
    const value = params.get(name)?.trim();
    if (value) labels[name] = value;
  }
  const referrer = externalReferrer();
  const stored = readStored();
  if (!Object.keys(labels).length) {
    // A plain external visit only fills in a missing referrer.
    if (!referrer || stored?.labels.referrer) return;
    if (stored) {
      stored.labels.referrer = referrer;
      write(stored);
      return;
    }
  }
  if (referrer) labels.referrer = referrer;
  write({ capturedAt: Date.now(), labels });
}

function write(value: StoredAttribution): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private modes; attribution is optional.
  }
}

export function readRegistrationAttribution():
  RegistrationAttribution | undefined {
  const labels = readStored()?.labels;
  return labels && Object.keys(labels).length ? labels : undefined;
}

export function clearRegistrationAttribution(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}
