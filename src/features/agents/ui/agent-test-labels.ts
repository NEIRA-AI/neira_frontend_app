export function testRunErrorKey(code: string | null | undefined) {
  switch (code) {
    case "provider_not_configured":
      return "chat.errorNotConfigured" as const;
    case "provider_auth":
      return "chat.errorAuth" as const;
    case "provider_payment_required":
      return "chat.errorCredits" as const;
    case "provider_model_unavailable":
      return "chat.errorModelUnavailable" as const;
    case "provider_rate_limited":
      return "chat.errorRateLimited" as const;
    case "provider_timeout":
      return "chat.errorTimeout" as const;
    case "provider_unavailable":
      return "chat.errorUnavailable" as const;
    case "context_too_large":
      return "chat.errorContextTooLarge" as const;
    case "run_interrupted":
      return "chat.errorInterrupted" as const;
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
    case "interruption":
      return "chat.stepInterruption" as const;
    default:
      return "chat.stepOther" as const;
  }
}

export function testRunStatusKey(status: string) {
  switch (status) {
    case "completed":
      return "chat.traceCompleted" as const;
    case "failed":
      return "chat.traceFailed" as const;
    default:
      return "chat.traceRunning" as const;
  }
}
