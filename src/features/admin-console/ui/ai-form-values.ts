import type { FormEvent } from "react";

import type { AISettings, GenerationParameters } from "../api/ai-settings-api";

export function showInvalidField(event: FormEvent<HTMLFormElement>) {
  if (!(event.target instanceof HTMLElement)) return;
  const disclosure = event.target.closest("details");
  if (disclosure) disclosure.open = true;
}

export const outputLimit = {
  name: "max_tokens",
  min: 1,
  max: 2147483647,
  step: 1,
} as const;

export const samplingParameters = [
  { name: "temperature", min: 0, max: 2, step: "any" },
  { name: "top_p", min: 0, max: 1, step: "any" },
  { name: "top_k", min: 0, max: 2147483647, step: 1 },
  { name: "min_p", min: 0, max: 1, step: "any" },
  { name: "top_a", min: 0, max: 1, step: "any" },
  { name: "frequency_penalty", min: -2, max: 2, step: "any" },
  { name: "presence_penalty", min: -2, max: 2, step: "any" },
  { name: "repetition_penalty", min: 0, max: 2, step: "any" },
  { name: "seed", min: -2147483648, max: 2147483647, step: 1 },
] as const;

const numberParameters = [outputLimit, ...samplingParameters] as const;

export const reasoningEfforts = [
  "max",
  "xhigh",
  "high",
  "medium",
  "low",
  "minimal",
  "none",
] as const;

export function formString(form: FormData, key: string, fallback = "") {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : fallback;
}

export function formNumber(form: FormData, key: string) {
  const value = formString(form, key);
  return value === "" ? null : Number(value);
}

export function formBoolean(form: FormData, key: string) {
  const value = formString(form, key);
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}

export function formList(form: FormData, key: string) {
  return formString(form, key)
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export function formModelParameters(
  form: FormData,
  previous: GenerationParameters = {},
): GenerationParameters {
  const result = { ...previous };
  for (const { name } of numberParameters) {
    if (!form.has(name)) continue;
    const value = formNumber(form, name);
    if (value === null) delete result[name];
    else result[name] = value;
  }
  if (form.has("reasoning_effort")) {
    const reasoning = reasoningEfforts.find(
      (value) => value === formString(form, "reasoning_effort"),
    );
    if (reasoning) result.reasoning_effort = reasoning;
    else delete result.reasoning_effort;
  }
  return result;
}

export function formContext(form: FormData) {
  return {
    history_messages: formNumber(form, "history_messages"),
    context_window_tokens: formNumber(form, "context_window_tokens"),
    max_input_tokens: formNumber(form, "max_input_tokens"),
  };
}

export function formAgentDefaults(
  form: FormData,
  current: AISettings["agent_defaults"],
) {
  const prompt = form.get("default_system_prompt");
  return {
    history_messages:
      formNumber(form, "history_messages") ?? current.history_messages,
    default_model_id: formString(
      form,
      "default_model_id",
      current.default_model_id,
    ),
    default_system_prompt:
      typeof prompt === "string" ? prompt : current.default_system_prompt,
  };
}

export function formJudge(form: FormData, current: AISettings["judge"]) {
  const only = formList(form, "judge_only");
  const order = formList(form, "judge_order");
  const allowFallbacks = formBoolean(form, "judge_allow_fallbacks");
  const zdr = formBoolean(form, "judge_zdr");
  const provider =
    only.length || order.length || allowFallbacks !== null || zdr !== null
      ? {
          only: only.length ? only : null,
          order: order.length ? order : null,
          allow_fallbacks: allowFallbacks,
          zdr,
        }
      : null;
  return {
    model_id: formString(form, "judge_model_id", current.model_id),
    min_probability: Number(formString(form, "min_probability")) / 100,
    min_margin: Number(formString(form, "min_margin")) / 100,
    history_messages:
      formNumber(form, "judge_history_messages") ?? current.history_messages,
    max_input_tokens: formNumber(form, "judge_max_input_tokens"),
    provider,
  };
}
