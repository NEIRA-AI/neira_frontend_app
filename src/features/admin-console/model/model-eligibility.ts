import type { AIModel } from "../api/ai-settings-api";

// OpenRouter advertises text output for these IDs, but they only return tool calls.
const toolCallOnlyModels = new Set([
  "scaledown/toolcall:free",
  "scaledown/toolcall-20261201:free",
]);

function supportsReplyChat(model: AIModel) {
  return (
    !model.id.endsWith(":batch") &&
    !toolCallOnlyModels.has(model.id) &&
    model.input_modalities.includes("text") &&
    model.output_modalities.includes("text") &&
    model.supported_parameters.includes("tools") &&
    (model.endpoints == null ||
      model.endpoints.includes("/api/v1/chat/completions"))
  );
}

export function supportsAgentReplies(model: AIModel) {
  return (
    supportsReplyChat(model) &&
    model.context_length !== null &&
    model.context_length > 1
  );
}

export function isReplyCatalogModel(model: AIModel) {
  return !model.available || model.replacement_model_id
    ? supportsReplyChat(model)
    : supportsAgentReplies(model);
}

export function isAvailableReplyModel(model: AIModel) {
  return Boolean(
    model.available &&
    !model.replacement_model_id &&
    supportsAgentReplies(model),
  );
}

export function isSelectableModel(model: AIModel) {
  return model.enabled && isAvailableReplyModel(model);
}

export function isJudgeModel(model: AIModel) {
  return (
    model.available &&
    model.input_modalities.includes("text") &&
    model.output_modalities.includes("decisions") &&
    (model.endpoints == null ||
      model.endpoints.includes("/api/v1/decisions") ||
      model.endpoints.includes("/api/alpha/decisions"))
  );
}
