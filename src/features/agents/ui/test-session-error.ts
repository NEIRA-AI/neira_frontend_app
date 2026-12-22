import { isAxiosError } from "axios";
import type { TFunction } from "i18next";
import { TestMessageStreamError } from "../api/agent-test-api";

export function testSessionErrorCode(error: unknown): string | undefined {
  if (error instanceof TestMessageStreamError) return error.code;
  if (!isAxiosError(error)) return undefined;
  const code: unknown = error.response?.data?.detail?.code;
  return typeof code === "string" ? code : undefined;
}

export function testSessionError(
  error: unknown,
  t: TFunction<"agents">,
): string {
  const detail = isAxiosError(error) ? error.response?.data?.detail : null;
  const code = testSessionErrorCode(error);
  if (code === "test_configuration_conflict") return t("testSessions.conflict");
  if (code === "test_run_in_progress") return t("testSessions.running");
  if (
    code === "model_unavailable" ||
    code === "unsupported_model" ||
    code === "unsupported_test_model"
  )
    return t("chat.errorModelUnavailable");
  if (code === "model_tools_unsupported") return t("chat.errorModelTools");
  if (code === "missing_prompt_variables" && Array.isArray(detail?.names))
    return t("variables.missing", { names: detail.names.join(", ") });
  return t("testSessions.saveError");
}
