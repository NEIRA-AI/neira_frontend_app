import axios from "axios";

import type { ChannelProvider } from "../api/channels-api";

type ChannelErrorDetail = { code?: string; message?: string };

export function channelErrorCode(error: unknown): string | null {
  if (!axios.isAxiosError(error)) return null;
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "channel_request_timeout";
  }
  const detail: unknown = error.response?.data?.detail;
  if (typeof detail === "object" && detail !== null) {
    const { code } = detail as ChannelErrorDetail;
    return typeof code === "string" ? code : null;
  }
  return null;
}

export function channelFailureKey(
  code: string | null,
  provider?: ChannelProvider,
) {
  switch (code) {
    case "invalid_token":
      return "invalidToken" as const;
    case "missing_permissions":
      if (provider === "hh") return "hhMissingPermissions" as const;
      if (provider === "vk_community") return "vkMissingPermissions" as const;
      return "missingPermissions" as const;
    case "channel_already_connected":
      return "accountAlreadyConnected" as const;
    case "connection_in_progress":
      return "connectionInProgress" as const;
    case "channel_request_timeout":
      return provider === "hh" ? ("hhRequestTimeout" as const) : null;
    case "provider_error":
      return "providerRejected" as const;
    case "pairing_permissions_missing":
      return "premiumMissingPermissions" as const;
    case "invalid_group":
      return "invalidVkCommunity" as const;
    case "provider_unavailable":
    case "webhook_not_configured":
    case "channel_credentials_unavailable":
      return "providerUnavailable" as const;
    case "webhook_conflict":
      if (provider === "hh") return "hhWebhookConflict" as const;
      return "webhookSetupFailed" as const;
    case "invalid_funnel":
      return "invalidFunnel" as const;
    case "webhook_replaced":
      return "webhookReplaced" as const;
    case "connection_unavailable":
      return "connectionNeedsReconnect" as const;
    case "connection_superseded":
      return "connectionSuperseded" as const;
    case "webhook_removal_failed":
      return "webhookRemovalFailed" as const;
    case "funnel_deleted":
      return "funnelDeleted" as const;
    case "channel_identity_changed":
      return "channelIdentityChanged" as const;
    default:
      return null;
  }
}
