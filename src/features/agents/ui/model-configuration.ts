import type { components } from "@/shared/api/generated/schema";

import type { ModelParameters } from "../api/agents-api";

export type ModelConfiguration = {
  modelId: string;
  parameters: ModelParameters;
};
export type ModelOption = components["schemas"]["TestModelRead"];
export type ModelParameter = components["schemas"]["ModelParameterRead"];

export function sameModelConfiguration(
  a: ModelConfiguration,
  b: ModelConfiguration,
) {
  return (
    a.modelId === b.modelId &&
    (
      [
        "temperature",
        "top_p",
        "frequency_penalty",
        "presence_penalty",
        "max_tokens",
      ] as const
    ).every(
      (name) => (a.parameters[name] ?? null) === (b.parameters[name] ?? null),
    )
  );
}

export function changeConfigurationModel(
  value: ModelConfiguration,
  model: ModelOption,
): ModelConfiguration {
  const parameters: ModelParameters = {};
  for (const spec of model.parameters) {
    const current = value.parameters[spec.name];
    if (spec.supported && current != null) {
      parameters[spec.name] = Math.max(
        spec.minimum,
        Math.min(spec.maximum, current),
      );
    }
  }
  return { modelId: model.id, parameters };
}
