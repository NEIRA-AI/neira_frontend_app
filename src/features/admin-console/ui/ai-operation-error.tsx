import { isAxiosError } from "axios";
import { useTranslation } from "react-i18next";

import { isAIConflict, isAILocked } from "../api/ai-admin-errors";

const errorLabels = {
  ai_catalog_not_configured: "catalogNotConfigured",
  default_model_required: "defaultRequired",
  default_model_unavailable: "modelUnavailable",
  default_prompt_requires_variables: "defaultPromptRequiresVariables",
  fallback_matches_model: "fallbackMatchesModel",
  fallback_model_unavailable: "fallbackUnavailable",
  model_is_replaced: "modelUnavailable",
  model_not_found: "modelUnavailable",
  model_unavailable: "modelUnavailable",
  replacement_target_unavailable: "modelUnavailable",
  judge_model_unavailable: "judgeUnavailable",
  model_incompatible: "incompatible",
} as const;

export function AIOperationError({
  error,
  fallback = "error",
}: {
  error: unknown;
  fallback?: "error" | "syncError";
}) {
  const { t } = useTranslation("adminConsole");
  if (!error) return null;

  const response = isAxiosError(error) ? error.response : undefined;
  const detail = response?.data?.detail;
  const code: unknown = detail?.code;
  const parameters = Array.isArray(detail?.parameters)
    ? detail.parameters
        .filter((value: unknown) => typeof value === "string")
        .join(", ")
    : "";
  let message: string = t(`ai.${fallback}`);
  if (isAIConflict(error)) message = t("ai.conflict");
  else if (isAILocked(error)) message = t("ai.locked");
  else if (code === "model_parameters_unsupported" && parameters)
    message = t("ai.unsupportedParameters", { parameters });
  else if (typeof code === "string" && Object.hasOwn(errorLabels, code))
    message = t(`ai.${errorLabels[code as keyof typeof errorLabels]}`);
  else if (response?.status === 400 || response?.status === 422)
    message = t("ai.invalid");

  return (
    <p className="text-sm leading-5 text-danger" role="alert">
      {message}
    </p>
  );
}
