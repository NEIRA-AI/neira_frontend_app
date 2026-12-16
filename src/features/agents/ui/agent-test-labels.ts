export function testRunErrorKey(code: string | null | undefined) {
  switch (code) {
    case "provider_not_configured":
    case "provider_auth":
    case "provider_payment_required":
      return "chat.errorModelService" as const;
    case "provider_model_unavailable":
    case "model_unavailable":
      return "chat.errorModelUnavailable" as const;
    case "model_tools_unsupported":
      return "chat.errorModelTools" as const;
    case "provider_rate_limited":
      return "chat.errorRateLimited" as const;
    case "provider_timeout":
    case "run_timeout":
      return "chat.errorTimeout" as const;
    case "provider_unavailable":
      return "chat.errorUnavailable" as const;
    case "context_too_large":
      return "chat.errorContextTooLarge" as const;
    case "run_interrupted":
      return "chat.errorInterrupted" as const;
    case "tool_limit_reached":
      return "chat.errorToolLimit" as const;
    case "tool_context_too_large":
      return "chat.errorToolContext" as const;
    case "tool_execution_failed":
      return "chat.errorToolExecution" as const;
    default:
      return "chat.errorGeneric" as const;
  }
}

export function testRunStepKey(kind: string) {
  switch (kind) {
    case "context_build":
      return "chat.stepContext" as const;
    case "model_call":
      return "chat.stepModel" as const;
    case "model_turn":
      return "chat.stepModelTurn" as const;
    case "tool_call":
      return "chat.stepTool" as const;
    case "interruption":
      return "chat.stepInterruption" as const;
    default:
      return "chat.stepOther" as const;
  }
}

export function testRunToolKey(name: unknown) {
  switch (name) {
    case "get_current_time":
      return "chat.timeToolCurrent" as const;
    case "shift_datetime":
      return "chat.timeToolShift" as const;
    case "date_period":
      return "chat.timeToolPeriod" as const;
    default:
      return "chat.stepTool" as const;
  }
}

export function testRunStatusKey(status: string) {
  switch (status) {
    case "buffering":
      return "chat.traceBuffering" as const;
    case "completed":
      return "chat.traceCompleted" as const;
    case "failed":
      return "chat.traceFailed" as const;
    default:
      return "chat.traceRunning" as const;
  }
}
