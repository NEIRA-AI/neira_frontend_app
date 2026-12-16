import { Check, CircleAlert, Link2, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { channelProviders } from "@/features/channels";
import { channelDetailsPath } from "@/shared/config/routes";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import type { AgentRead } from "../api/agents-api";
import type { AgentConnectionRead } from "../api/agent-live-api";
import { useAgentConnections } from "../model/use-agent-connections";
import { useDisconnectAgentChannel } from "../model/use-disconnect-agent-channel";
import { useTestModels } from "../model/use-agent-test";
import { AgentChannelPicker } from "./agent-channel-picker";
import { AgentChannelMenu } from "./agent-channel-menu";
import { AgentLiveConfirmDialog } from "./agent-live-confirm-dialog";
import { liveDate, liveErrorKey } from "./agent-live-labels";
import { modelDisplayTitle } from "./model-configuration";

export function AgentConnectionsPanel({
  agent,
  workspaceId,
  canManage,
  onOpenPrompt,
}: {
  agent: AgentRead;
  workspaceId: string;
  canManage: boolean;
  onOpenPrompt: () => void;
}) {
  const { t, i18n } = useTranslation("agentsLive");
  const { workspaces } = useAuth();
  const timezone = workspaces.find((item) => item.id === workspaceId)?.timezone;
  const connections = useAgentConnections(workspaceId, agent.id);
  const models = useTestModels(workspaceId);
  const disconnect = useDisconnectAgentChannel(workspaceId, agent.id);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [disconnectTarget, setDisconnectTarget] =
    useState<AgentConnectionRead | null>(null);
  if (connections.isPending)
    return (
      <p className="py-5 text-sm text-muted-strong" role="status">
        {t("loading")}
      </p>
    );
  if (connections.isError)
    return (
      <div
        className="rounded-2xl border border-line bg-surface p-5"
        role="alert"
      >
        <p className="text-sm text-danger">{t("loadError")}</p>
        <Button
          className="mt-3"
          onClick={() => void connections.refetch()}
          variant="outline"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {t("retry")}
        </Button>
      </div>
    );
  const data = connections.data;
  const connected = data.channels.filter((row) => row.agent_id === agent.id);
  const publication = data.publication;
  const effectiveModelId =
    publication?.effective_model_id ?? publication?.model_id;
  const effectiveModel = models.data?.models.find(
    (row) => row.id === effectiveModelId,
  );
  const model = modelDisplayTitle(
    publication?.model_label ?? effectiveModel?.label,
    publication?.model_provider ?? effectiveModel?.provider,
    effectiveModelId ?? "—",
  );
  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
            {publication ? (
              <Check aria-hidden="true" className="size-5" />
            ) : (
              <Link2 aria-hidden="true" className="size-5" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold">{t("publicationTitle")}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-strong">
              {publication
                ? t("published", {
                    date: liveDate(
                      publication.created_at,
                      i18n.resolvedLanguage ?? "ru",
                      timezone,
                    ),
                    version: publication.prompt_version_number,
                  })
                : t("notPublished")}
            </p>
            {publication && (
              <div className="mt-1 text-sm text-muted-strong">
                <p>{t("publicationModel", { model })}</p>
                {effectiveModelId !== publication.model_id && (
                  <p className="mt-1 text-xs break-all text-muted">
                    {t("publicationModelOriginal", {
                      model: publication.model_id,
                    })}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-strong">
          {t(
            !publication
              ? "notPublishedHint"
              : agent.is_active
                ? "activeHint"
                : "inactiveHint",
          )}
        </p>
        {!publication && (
          <Button
            className="mt-4"
            onClick={onOpenPrompt}
            size="sm"
            variant="outline"
          >
            {t("prompt")}
          </Button>
        )}
        {publication &&
          agent.is_active &&
          connected.some(
            (channel) => channel.provider !== "telegram_premium",
          ) &&
          !data.worker_online && (
            <div
              className="mt-4 flex items-start gap-2 rounded-xl bg-warning-soft p-3 text-warning-ink"
              role="status"
            >
              <CircleAlert
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
              <div>
                <p className="text-sm font-medium">{t("servicePaused")}</p>
                <p className="mt-1 text-xs leading-5">
                  {t("servicePausedHint")}
                </p>
              </div>
            </div>
          )}
      </section>
      <section className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold">{t("channelsTitle")}</h2>
          {canManage && (
            <Button
              onClick={() => setPickerOpen(true)}
              size="sm"
              variant="outline"
            >
              <Plus aria-hidden="true" className="size-4" />
              {t("addChannel")}
            </Button>
          )}
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-strong">
          {t("channelsHint")}
        </p>
        {connected.length === 0 ? (
          <div className="py-7">
            <p className="text-sm font-medium">{t("noChannels")}</p>
            <p className="mt-2 text-sm leading-6 text-muted-strong">
              {t("noChannelsHint")}
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {connected.map((channel) => {
              const bindingOnly = channel.provider === "telegram_premium";
              const available = channel.status === "active";
              const connectionLabel = bindingOnly
                ? "bindingSaved"
                : "connected";
              const provider = channelProviders.find(
                (row) => row.id === channel.provider,
              );
              return (
                <li
                  className="flex min-w-0 flex-wrap items-center gap-3 py-4"
                  key={channel.channel_id}
                >
                  <Link
                    aria-label={t("openChannel", { name: channel.name })}
                    className="flex min-w-0 flex-1 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-brand"
                    to={channelDetailsPath(channel.channel_id)}
                  >
                    {provider && (
                      <img
                        alt=""
                        className="size-9 shrink-0 object-contain"
                        src={provider.icon}
                      />
                    )}
                    <span className="min-w-0 break-words">
                      <span className="block text-sm font-medium hover:text-brand">
                        {channel.name}
                      </span>
                      {bindingOnly && (
                        <span className="mt-1 block text-xs text-muted-strong">
                          {t("premiumBindingHint")}
                        </span>
                      )}
                    </span>
                  </Link>
                  <Badge
                    tone={
                      available
                        ? bindingOnly
                          ? "neutral"
                          : "success"
                        : "warning"
                    }
                  >
                    {t(available ? connectionLabel : "channelUnavailable")}
                  </Badge>
                  {canManage && (
                    <AgentChannelMenu
                      channelName={channel.name}
                      onDisconnect={() => {
                        disconnect.reset();
                        setDisconnectTarget(channel);
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {!canManage && (
          <p className="mt-3 text-xs leading-5 text-muted-strong">
            {t("readOnly")}
          </p>
        )}
      </section>
      {pickerOpen && (
        <AgentChannelPicker
          agentId={agent.id}
          workspaceId={workspaceId}
          channels={data.channels}
          onClose={() => setPickerOpen(false)}
        />
      )}
      {disconnectTarget && (
        <AgentLiveConfirmDialog
          title={t("disconnectTitle")}
          description={t(
            disconnectTarget.provider === "telegram_premium"
              ? "premiumDisconnectHint"
              : "disconnectHint",
            { name: disconnectTarget.name },
          )}
          confirmLabel={t("disconnect")}
          danger
          pending={disconnect.isPending}
          error={
            disconnect.isError ? t(liveErrorKey(disconnect.error)) : undefined
          }
          onClose={() => setDisconnectTarget(null)}
          onConfirm={async () => {
            if (!disconnectTarget.binding_id) return;
            try {
              await disconnect.mutateAsync(disconnectTarget.binding_id);
              setDisconnectTarget(null);
            } catch {
              /* Keep the channel and recoverable error visible. */
            }
          }}
        />
      )}
    </div>
  );
}
