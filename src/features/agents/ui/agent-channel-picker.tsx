import { Link2, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { channelProviders } from "@/features/channels";
import { ROUTES } from "@/shared/config/routes";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { SideDrawer } from "@/shared/ui/side-drawer";

import type { AgentConnectionRead } from "../api/agent-live-api";
import { useConnectAgentChannel } from "../model/use-connect-agent-channel";
import { liveErrorKey } from "./agent-live-labels";

export function AgentChannelPicker({
  agentId,
  workspaceId,
  channels,
  onClose,
}: {
  agentId: string;
  workspaceId: string;
  channels: AgentConnectionRead[];
  onClose: () => void;
}) {
  const { t } = useTranslation("agentsLive");
  const connect = useConnectAgentChannel(workspaceId, agentId);
  return (
    <SideDrawer
      busy={connect.isPending}
      title={t("chooseChannels")}
      description={t("chooseChannelsHint")}
      closeLabel={t("close")}
      onClose={onClose}
      icon={
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          <Link2 aria-hidden="true" className="size-5" />
        </span>
      }
      footer={
        <Button asChild className="w-full" variant="outline">
          <Link to={ROUTES.CHANNELS_CONNECT}>
            <Plus aria-hidden="true" className="size-4" />
            {t("createChannel")}
          </Link>
        </Button>
      }
    >
      {connect.isError && (
        <p className="mb-4 text-sm leading-6 text-danger" role="alert">
          {t(liveErrorKey(connect.error))}
        </p>
      )}
      {channels.length === 0 ? (
        <p className="text-sm leading-6 text-muted-strong">
          {t("noAvailableChannels")}
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {channels.map((channel) => {
            const connected = channel.agent_id === agentId;
            const isTelegramPremium = channel.provider === "telegram_premium";
            const pending =
              connect.isPending && connect.variables === channel.channel_id;
            const unavailable =
              channel.status !== "active" || Boolean(channel.agent_id);
            const provider = channelProviders.find(
              (item) => item.id === channel.provider,
            );
            return (
              <li
                className="flex flex-wrap items-center gap-3 py-4 first:pt-0"
                key={channel.channel_id}
              >
                {provider && (
                  <img
                    alt=""
                    className="size-9 shrink-0 object-contain"
                    src={provider.icon}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-medium">
                    {channel.name}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-strong">
                    {connected
                      ? channel.status !== "active"
                        ? t("reconnectChannel")
                        : t(
                            isTelegramPremium
                              ? "premiumBindingHint"
                              : "connected",
                          )
                      : channel.agent_id
                        ? t("assigned", { name: channel.agent_name ?? "—" })
                        : channel.status !== "active"
                          ? t("reconnectChannel")
                          : t(
                              isTelegramPremium
                                ? "premiumBindingHint"
                                : "activeChannel",
                            )}
                  </p>
                </div>
                {connected ? (
                  <Badge tone="success">{t("connected")}</Badge>
                ) : (
                  <Button
                    disabled={unavailable || connect.isPending}
                    size="sm"
                    variant="outline"
                    onClick={() => void connect.mutate(channel.channel_id)}
                  >
                    {t(pending ? "connecting" : "connect")}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </SideDrawer>
  );
}
