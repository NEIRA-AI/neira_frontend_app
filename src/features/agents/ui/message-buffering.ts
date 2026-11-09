import type { components } from "@/shared/api/generated/schema";

export type MessageBufferingConfiguration =
  components["schemas"]["MessageBufferingConfiguration"];
export type MessageBufferingDraft = {
  enabled: boolean;
  wait: string;
  maximum: string;
};

export function bufferingDraft(
  value: MessageBufferingConfiguration,
): MessageBufferingDraft {
  return {
    enabled: value.message_buffering_enabled,
    wait: String(value.buffering_wait_seconds),
    maximum: String(value.buffering_max_seconds / 60),
  };
}

export function bufferingValue(
  draft: MessageBufferingDraft,
): MessageBufferingConfiguration | null {
  if (!/^\d+$/.test(draft.wait) || !/^\d+$/.test(draft.maximum)) return null;
  const wait = Number(draft.wait);
  const maximum = Number(draft.maximum);
  if (wait < 1 || wait > 60 || maximum < 0 || maximum > 15) return null;
  return {
    message_buffering_enabled: draft.enabled,
    buffering_wait_seconds: wait,
    buffering_max_seconds: maximum * 60,
  };
}
