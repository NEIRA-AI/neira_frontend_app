import type { components } from "@/shared/api/generated/schema";

import type { ModelParameters } from "../api/agents-api";

export type ModelConfiguration = {
  modelId: string;
  parameters: ModelParameters;
  label?: string | null;
  provider?: string | null;
};
export type ModelOption = components["schemas"]["TestModelRead"];
type ModelParameter = components["schemas"]["ModelParameterRead"];
export type ReasoningEffort = NonNullable<ModelParameters["reasoning_effort"]>;

const editableParameters = [
  "temperature",
  "top_p",
  "top_k",
  "min_p",
  "top_a",
  "frequency_penalty",
  "presence_penalty",
  "repetition_penalty",
  "seed",
] as const;
export type EditableParameter = (typeof editableParameters)[number];
export type ModelParameterControl = Omit<ModelParameter, "name"> & {
  name: EditableParameter;
};

export function modelDisplayTitle(
  label: string | null | undefined,
  provider: string | null | undefined,
  fallback: string,
) {
  const name = label?.trim();
  const prefix = provider?.trim();
  if (!name) return fallback;
  if (!prefix) return name;
  const comparableName = name.toLocaleLowerCase();
  const comparablePrefix = prefix.toLocaleLowerCase();
  return comparableName === comparablePrefix ||
    comparableName.startsWith(`${comparablePrefix} / `)
    ? name
    : `${prefix} / ${name}`;
}

export function editableModelParameters(
  model: ModelOption | undefined,
): ModelParameterControl[] {
  const specs = model?.parameters ?? [];
  return editableParameters.flatMap((name) => {
    const spec = specs.find((spec) => spec.name === name && spec.supported);
    return spec ? [{ ...spec, name }] : [];
  });
}

export function workspaceModelParameters(parameters: ModelParameters) {
  const values = { ...parameters };
  delete values.max_tokens;
  return values;
}

export function sameModelConfiguration(
  a: ModelConfiguration,
  b: ModelConfiguration,
) {
  if (a.modelId !== b.modelId) return false;
  const keys = new Set([
    ...(Object.keys(a.parameters) as (keyof ModelParameters)[]),
    ...(Object.keys(b.parameters) as (keyof ModelParameters)[]),
  ]);
  return [...keys].every(
    (name) => (a.parameters[name] ?? null) === (b.parameters[name] ?? null),
  );
}

export function changeConfigurationModel(
  value: ModelConfiguration,
  previousModel: ModelOption | undefined,
  model: ModelOption,
): ModelConfiguration {
  const previousNames = new Set(
    editableModelParameters(previousModel).map((spec) => spec.name),
  );
  const parameters: ModelParameters = {};
  for (const spec of editableModelParameters(model)) {
    const current = value.parameters[spec.name];
    if (current != null && previousNames.has(spec.name)) {
      parameters[spec.name] = Math.max(
        spec.minimum,
        Math.min(spec.maximum, current),
      );
    }
  }
  const reasoning = value.parameters.reasoning_effort;
  if (
    reasoning &&
    previousModel?.reasoning_efforts?.includes(reasoning) &&
    model.reasoning_efforts?.includes(reasoning)
  ) {
    parameters.reasoning_effort = reasoning;
  }
  return {
    modelId: model.id,
    label: model.label,
    provider: model.provider,
    parameters,
  };
}
