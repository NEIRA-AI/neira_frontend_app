import { Pause, Trash2 } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router";

import { useAuth } from "@/features/auth";
import { useListFunnels } from "@/features/funnels";
import {
  ROUTES,
  telegramPremiumReconnectPath,
  wazzupAccountPath,
} from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import {
  getTokenProvider,
  isWazzupChannelStopped,
  providerDetails,
} from "./model/channel-presentation";
import { useChannel } from "./model/use-channel";
import { useCheckChannel } from "./model/use-check-channel";
import { useChannelNotice } from "./model/use-channel-notice";
import { useDeleteChannel } from "./model/use-delete-channel";
import { useDisconnectChannel } from "./model/use-disconnect-channel";
import { useRefreshChannel } from "./model/use-refresh-channel";
import { useReconnectWazzupChannel } from "./model/use-reconnect-wazzup-channel";
import { useReconnectChannel } from "./model/use-connect-channel";
import { useUpdateChannel } from "./model/use-update-channel";
import { ChannelActionDialog } from "./ui/channel-action-dialog";
import { ChannelConnectionCard } from "./ui/channel-connection-card";
import { ChannelEventTrace } from "./ui/channel-event-trace";
import { ChannelInfoCard } from "./ui/channel-info-card";
import { ChannelNoticeToast } from "./ui/channel-notice";
import { ChannelRecordStatusBadge } from "./ui/channel-presentation";
import { ChannelSettingsForm } from "./ui/channel-settings-form";
import { ConnectGuideDrawer } from "./ui/connect-guide-drawer";
import { ReconnectChannelDialog } from "./ui/reconnect-channel-dialog";

function ChannelPage() {
  const { t } = useTranslation("channels");
  const { channelId } = useParams<"channelId">();
  const navigate = useNavigate();
  const { user, workspaceId, workspaces } = useAuth();
  const workspace = workspaceId ?? "";
  const role = workspaces.find((item) => item.id === workspaceId)?.role;
  const canManage = role === "owner" || role === "admin";
  const channelQuery = useChannel(workspace, channelId ?? "");
  const channel = channelQuery.data;
  const isPremium = channel?.provider === "telegram_premium";
  const isWazzup = channel?.provider === "whatsapp_wazzup";
  const isInstagram = channel?.provider === "instagram_official";
  const canInspectEvents =
    user?.platform_role === "admin" || Boolean(user?.impersonation);
  const canViewEvents = canInspectEvents || (isInstagram && canManage);
  const { notice, notify, dismiss } = useChannelNotice(
    "connectSuccess",
    "reconnectSuccess",
  );
  const [dialog, setDialog] = useState<"disconnect" | "delete" | null>(null);
  const [reconnectOpen, setReconnectOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [tab, setTab] = useState<"settings" | "events">("settings");
  const settingsTabRef = useRef<HTMLButtonElement>(null);
  const eventsTabRef = useRef<HTMLButtonElement>(null);
  const activeTab = canViewEvents ? tab : "settings";
  const funnelsQuery = useListFunnels(workspace);
  const update = useUpdateChannel(workspace, notify);
  const check = useCheckChannel(workspace, notify);
  const refresh = useRefreshChannel(workspace, notify);
  const reconnect = useReconnectChannel(workspace, notify, () =>
    setReconnectOpen(false),
  );
  const reconnectWazzup = useReconnectWazzupChannel(workspace, notify);
  const disconnect = useDisconnectChannel(workspace, notify, () =>
    setDialog(null),
  );
  const remove = useDeleteChannel(workspace, notify, () =>
    navigate(ROUTES.CHANNELS, { state: { channelNotice: "deleteSuccess" } }),
  );
  const busy =
    update.isPending ||
    check.isPending ||
    refresh.isPending ||
    reconnect.isPending ||
    reconnectWazzup.isPending ||
    disconnect.isPending ||
    remove.isPending;

  function confirmAction() {
    if (!channel || !dialog || !canManage) return;
    if (dialog === "delete") remove.mutate(channel);
    else disconnect.mutate(channel);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      !canViewEvents ||
      !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
    ) {
      return;
    }
    event.preventDefault();
    const next =
      event.key === "Home"
        ? "settings"
        : event.key === "End"
          ? "events"
          : activeTab === "settings"
            ? "events"
            : "settings";
    setTab(next);
    if (next === "settings") settingsTabRef.current?.focus();
    else eventsTabRef.current?.focus();
  }

  if (channelQuery.isPending) {
    return (
      <p className="px-6 py-12 text-sm text-muted" role="status">
        {t("loading")}
      </p>
    );
  }
  if (!channelId || channelQuery.isError || !channel) {
    return (
      <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-4 px-4 py-12 text-center">
        <h1 className="text-2xl font-semibold text-ink">
          {t("missingChannel")}
        </h1>
        <Button asChild>
          <Link to={ROUTES.CHANNELS}>{t("backToChannels")}</Link>
        </Button>
      </div>
    );
  }
  const provider = providerDetails(channel.provider);
  const tokenProvider = getTokenProvider(channel.provider);
  const canDisconnect =
    channel.status === "active" ||
    (isWazzup && !isWazzupChannelStopped(channel));
  const settingsForm = (
    <ChannelSettingsForm
      busy={busy}
      canManage={canManage}
      channel={channel}
      funnels={funnelsQuery.data ?? []}
      key={channel.id}
      onSave={(name, funnelId) =>
        update.mutate({ id: channel.id, name, funnel_id: funnelId })
      }
    />
  );

  return (
    <div className="min-h-full bg-page text-ink">
      <ChannelNoticeToast notice={notice} onDismiss={dismiss} />
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <nav
          aria-label={t("breadcrumb")}
          className="mx-auto flex h-20 w-full max-w-[900px] items-center gap-2 px-4 text-sm sm:px-6"
        >
          <Link
            className="text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
            to={ROUTES.CHANNELS}
          >
            {t("breadcrumb")}
          </Link>
          <span aria-hidden="true" className="text-muted">
            /
          </span>
          <span className="truncate">{channel.name}</span>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-[900px] space-y-4 px-4 pb-12 pt-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <img alt="" className="size-7 object-contain" src={provider.icon} />
            <h1 className="min-w-0 truncate text-2xl font-bold">
              {channel.name}
            </h1>
            <ChannelRecordStatusBadge channel={channel} />
          </div>
          {canManage && (
            <div className="flex flex-wrap gap-2">
              {isWazzup && channel.wazzup_account_id && (
                <Button asChild size="sm" variant="outline">
                  <Link to={wazzupAccountPath(channel.wazzup_account_id)}>
                    {t("wazzupManage")}
                  </Link>
                </Button>
              )}
              {canDisconnect && (
                <Button
                  disabled={isWazzup && busy}
                  onClick={() => setDialog("disconnect")}
                  size="sm"
                  variant="outline"
                >
                  <Pause aria-hidden="true" className="size-4" />
                  {t("disconnect")}
                </Button>
              )}
              <Button
                disabled={isWazzup && busy}
                onClick={() => setDialog("delete")}
                size="sm"
                variant="ghost"
              >
                <Trash2 aria-hidden="true" className="size-4" />
                {t("delete")}
              </Button>
            </div>
          )}
        </div>
        <ChannelInfoCard channel={channel} />
        <ChannelConnectionCard
          busy={busy}
          canManage={canManage}
          channel={channel}
          onCheck={() => check.mutate(channel)}
          onReconnect={() => {
            if (isWazzup) {
              reconnectWazzup.mutate(channel.id);
            } else if (isPremium || isInstagram) {
              void navigate(telegramPremiumReconnectPath(channel.id));
            } else {
              reconnect.clearError();
              setReconnectOpen(true);
            }
          }}
          onRefresh={() => refresh.mutate(channel)}
        />
        <Card className="border-0 p-4 sm:p-6">
          {canViewEvents ? (
            <div
              aria-label={t("channelSections")}
              className="flex gap-1 border-b border-line"
              role="tablist"
            >
              <button
                aria-controls="channel-settings-panel"
                aria-selected={activeTab === "settings"}
                className={`-mb-px min-h-11 border-b-2 px-4 text-sm font-semibold transition-colors focus-visible:rounded-t-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${activeTab === "settings" ? "border-brand text-ink" : "border-transparent text-muted hover:text-ink"}`}
                id="channel-settings-tab"
                onClick={() => setTab("settings")}
                onKeyDown={handleTabKeyDown}
                ref={settingsTabRef}
                role="tab"
                tabIndex={activeTab === "settings" ? 0 : -1}
                type="button"
              >
                {t("configuration")}
              </button>
              <button
                aria-controls="channel-events-panel"
                aria-selected={activeTab === "events"}
                className={`-mb-px min-h-11 border-b-2 px-4 text-sm font-semibold transition-colors focus-visible:rounded-t-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${activeTab === "events" ? "border-brand text-ink" : "border-transparent text-muted hover:text-ink"}`}
                id="channel-events-tab"
                onClick={() => setTab("events")}
                onKeyDown={handleTabKeyDown}
                ref={eventsTabRef}
                role="tab"
                tabIndex={activeTab === "events" ? 0 : -1}
                type="button"
              >
                {t("eventTrace")}
              </button>
            </div>
          ) : (
            <h2 className="text-base font-semibold">{t("configuration")}</h2>
          )}
          {canViewEvents ? (
            <>
              <div
                aria-labelledby="channel-settings-tab"
                className="mt-5"
                hidden={activeTab !== "settings"}
                id="channel-settings-panel"
                role="tabpanel"
                tabIndex={0}
              >
                {settingsForm}
              </div>
              <div
                aria-labelledby="channel-events-tab"
                className="mt-5"
                hidden={activeTab !== "events"}
                id="channel-events-panel"
                role="tabpanel"
                tabIndex={0}
              >
                {activeTab === "events" && (
                  <ChannelEventTrace
                    canInspect={canInspectEvents}
                    channelId={channel.id}
                    workspaceId={workspace}
                  />
                )}
              </div>
            </>
          ) : (
            <div className="mt-5">{settingsForm}</div>
          )}
        </Card>
      </main>
      {dialog && (
        <ChannelActionDialog
          action={dialog}
          busy={busy}
          channel={channel}
          onClose={() => setDialog(null)}
          onConfirm={confirmAction}
        />
      )}
      {canManage && reconnectOpen && tokenProvider && (
        <ReconnectChannelDialog
          channelId={channel.id}
          key={channel.id}
          busy={reconnect.isPending}
          name={channel.name}
          provider={tokenProvider}
          error={reconnect.errorMessage}
          onClose={() => setReconnectOpen(false)}
          onGuideOpen={() => setGuideOpen(true)}
          onSubmit={(token) =>
            reconnect.mutate(
              {
                id: channel.id,
                provider: channel.provider,
                workspace_id: channel.workspace_id,
                token,
              },
              { onSettled: reconnect.reset },
            )
          }
        />
      )}
      {tokenProvider && (
        <ConnectGuideDrawer
          onOpenChange={setGuideOpen}
          open={guideOpen}
          provider={tokenProvider}
        />
      )}
    </div>
  );
}

export const Component = ChannelPage;
