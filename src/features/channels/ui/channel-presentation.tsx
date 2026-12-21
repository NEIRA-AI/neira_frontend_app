import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui/badge";

import type { ChannelRead, ChannelStatus } from "../api/channels-api";
import { isWazzupChannelStopped } from "../model/channel-presentation";

export function ChannelStatusBadge({ status }: { status: ChannelStatus }) {
  const { t } = useTranslation("channels");
  switch (status) {
    case "active":
      return <Badge tone="success">{t("active")}</Badge>;
    case "disconnected":
      return <Badge tone="warning">{t("disconnected")}</Badge>;
    case "needs_reconnect":
      return <Badge tone="danger">{t("needsReconnect")}</Badge>;
    case "pending":
      return <Badge tone="brandSoft">{t("pending")}</Badge>;
  }
}

export function WazzupStatusBadge({ state }: { state: string | null }) {
  const { t } = useTranslation("channels");

  if (state === "active") return <Badge tone="success">{t("active")}</Badge>;
  if (state === "notEnoughMoney")
    return <Badge tone="warning">{t("wazzupUnpaid")}</Badge>;
  return (
    <Badge tone="neutral">
      {t(state === null ? "wazzupChannelUnavailable" : "wazzupInactive")}
    </Badge>
  );
}

export function ChannelRecordStatusBadge({
  channel,
}: {
  channel: ChannelRead;
}) {
  if (
    channel.provider === "whatsapp_wazzup" &&
    !isWazzupChannelStopped(channel) &&
    channel.status !== "needs_reconnect"
  ) {
    const state = channel.profile.state;
    return (
      <WazzupStatusBadge state={typeof state === "string" ? state : null} />
    );
  }
  return <ChannelStatusBadge status={channel.status} />;
}
