import axios from "axios";

type ChannelErrorDetail = { code?: string; message?: string };

export function channelErrorCode(error: unknown): string | null {
  if (!axios.isAxiosError(error)) return null;
  const detail: unknown = error.response?.data?.detail;
  if (typeof detail === "object" && detail !== null) {
    const { code } = detail as ChannelErrorDetail;
    return typeof code === "string" ? code : null;
  }
  return null;
}

export function channelFailureKey(code: string | null) {
  switch (code) {
    case "invalid_token":
      return "invalidToken" as const;
    case "missing_permissions":
      return "missingPermissions" as const;
    case "pairing_permissions_missing":
      return "premiumMissingPermissions" as const;
    case "invalid_group":
      return "invalidVkCommunity" as const;
    case "provider_unavailable":
    case "instagram_unavailable":
    case "instagram_not_configured":
    case "webhook_not_configured":
    case "channel_credentials_unavailable":
      return "providerUnavailable" as const;
    case "webhook_conflict":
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
    case "instagram_unsubscribe_pending":
      return "instagramUnsubscribePending" as const;
    case "instagram_access_denied":
      return "instagramOAuthDenied" as const;
    case "funnel_deleted":
      return "funnelDeleted" as const;
    case "wazzup_channel_missing":
      return "wazzupChannelMissing" as const;
    case "wazzup_channel_inactive":
      return "wazzupChannelInactive" as const;
    case "wazzup_invalid_key":
      return "wazzupInvalidKey" as const;
    case "wazzup_key_permissions":
      return "wazzupKeyPermissions" as const;
    case "channel_identity_changed":
      return "channelIdentityChanged" as const;
    default:
      return null;
  }
}

export function wazzupFailureKey(error: unknown) {
  const code = channelErrorCode(error);
  switch (code) {
    case "invalid_token":
      return "wazzupInvalidKey" as const;
    case "missing_permissions":
      return "wazzupKeyPermissions" as const;
    case "wazzup_account_not_found":
      return "wazzupMissingAccount" as const;
    case "wazzup_key_missing_channels":
      return "wazzupKeyMissingChannels" as const;
    case "wazzup_account_identity_unverified":
      return "wazzupIdentityUnverified" as const;
    case "invalid_wazzup_channel_selection":
    case "wazzup_account_changed":
      return "wazzupStaleSelection" as const;
    case "wazzup_channel_already_selected":
      return "wazzupChannelAlreadySelected" as const;
    case "wazzup_webhook_test_failed":
      return "wazzupWebhookTestFailed" as const;
    default:
      return channelFailureKey(code);
  }
}
