import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useSearchParams } from "react-router";

import { useAuth } from "@/features/auth";
import { CreateFunnelDialog, useListFunnels } from "@/features/funnels";
import { ROUTES, channelDetailsPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import { useChannelNotice } from "./model/use-channel-notice";
import { useChannel } from "./model/use-channel";
import { useConnectChannelFlow } from "./model/use-connect-channel-flow";
import { ChannelNoticeToast } from "./ui/channel-notice";
import { ChooseProviderStep } from "./ui/choose-provider-step";
import { ConnectFunnelStep } from "./ui/connect-funnel-step";
import { ConnectGuideDrawer } from "./ui/connect-guide-drawer";
import { ConnectProgress } from "./ui/connect-progress";
import { SetupChannelStep } from "./ui/setup-channel-step";
import { TelegramPremiumStep } from "./ui/telegram-premium-step";

function ConnectChannelPage({ reconnectId }: { reconnectId: string }) {
  const { t } = useTranslation("channels");
  const navigate = useNavigate();
  const { user, workspaceId, workspaces } = useAuth();
  const workspace = workspaceId ?? "";
  const role = workspaces.find((item) => item.id === workspaceId)?.role;
  const canManage = role === "owner" || role === "admin";
  const reconnectQuery = useChannel(workspace, canManage ? reconnectId : "");
  const reconnectChannel = reconnectQuery.data;
  const funnelsQuery = useListFunnels(workspace);
  const { notice, notify, dismiss } = useChannelNotice();
  const [guideOpen, setGuideOpen] = useState(false);
  const [createFunnelOpen, setCreateFunnelOpen] = useState(false);
  const flow = useConnectChannelFlow(workspace, notify);
  const isPremium = flow.provider === "telegram_premium";

  function back() {
    if (reconnectId) {
      void navigate(
        reconnectChannel ? channelDetailsPath(reconnectId) : ROUTES.CHANNELS,
      );
    } else if (flow.step === 1) void navigate(ROUTES.CHANNELS);
    else flow.back();
  }

  return (
    <div className="min-h-full bg-page text-ink">
      <ChannelNoticeToast notice={notice} onDismiss={dismiss} />
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <nav
          aria-label={t(reconnectId ? "reconnect" : "connectTitle")}
          className="mx-auto flex h-20 w-full max-w-[1080px] items-center gap-2 px-4 text-sm sm:px-6 lg:px-8"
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
          <span aria-current="page">
            {t(reconnectId ? "reconnect" : "connectTitle")}
          </span>
        </nav>
      </header>
      {!canManage ? (
        <div className="mx-auto max-w-xl px-4 py-16 text-center">
          <h1 className="text-xl font-semibold">{t("unavailable")}</h1>
          <Button asChild className="mt-6">
            <Link to={ROUTES.CHANNELS}>{t("backToChannels")}</Link>
          </Button>
        </div>
      ) : (
        <main className="mx-auto grid w-full max-w-[1080px] gap-6 px-4 pb-12 pt-6 sm:px-6 lg:px-8 xl:grid-cols-[200px_minmax(0,1fr)] xl:gap-8">
          <aside>
            <button
              className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-ink focus-visible:rounded focus-visible:outline-2 focus-visible:outline-brand"
              disabled={flow.checking || flow.connecting}
              onClick={back}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              {t("back")}
            </button>
            {!reconnectId && (
              <ConnectProgress includesFunnel={!isPremium} step={flow.step} />
            )}
          </aside>
          <section className="min-w-0">
            {reconnectId &&
              (reconnectQuery.isPending ? (
                <p className="text-sm text-muted" role="status">
                  {t("loading")}
                </p>
              ) : reconnectChannel?.provider === "telegram_premium" && user ? (
                <TelegramPremiumStep
                  reconnectChannel={reconnectChannel}
                  userId={user.id}
                  workspaceId={workspace}
                />
              ) : (
                <p className="text-sm text-danger" role="alert">
                  {t("missingChannel")}
                </p>
              ))}
            {!reconnectId && flow.step === 1 && (
              <ChooseProviderStep
                onContinue={flow.next}
                onSelect={flow.chooseProvider}
                selected={flow.provider}
              />
            )}
            {!reconnectId && flow.step === 2 && isPremium && user && (
              <TelegramPremiumStep userId={user.id} workspaceId={workspace} />
            )}
            {!reconnectId &&
              flow.step === 2 &&
              flow.provider &&
              flow.provider !== "telegram_premium" && (
                <SetupChannelStep
                  checking={flow.checking}
                  error={flow.error}
                  groupId={flow.groupId}
                  name={flow.name}
                  onBack={back}
                  onGroupIdChange={flow.changeGroupId}
                  onGuideOpen={() => setGuideOpen(true)}
                  onNameChange={flow.setName}
                  onSubmit={flow.checkCredentials}
                  onTokenChange={flow.changeToken}
                  provider={flow.provider}
                  token={flow.token}
                />
              )}
            {!reconnectId &&
              flow.step === 3 &&
              flow.provider &&
              flow.provider !== "telegram_premium" &&
              flow.verified && (
                <ConnectFunnelStep
                  canCreateFunnel={role === "owner"}
                  connecting={flow.connecting}
                  funnelId={flow.funnelId}
                  funnels={funnelsQuery.data ?? []}
                  funnelsError={funnelsQuery.isError}
                  loadingFunnels={funnelsQuery.isPending}
                  onBack={back}
                  onCreateFunnel={() => setCreateFunnelOpen(true)}
                  onFinish={flow.finish}
                  onFunnelChange={flow.setFunnelId}
                  onRetryFunnels={() => void funnelsQuery.refetch()}
                  provider={flow.provider}
                  verified={flow.verified}
                />
              )}
          </section>
        </main>
      )}
      {flow.provider &&
        flow.provider !== "telegram_premium" &&
        !reconnectId && (
          <ConnectGuideDrawer
            onOpenChange={setGuideOpen}
            open={guideOpen}
            provider={flow.provider}
          />
        )}
      {workspaceId && createFunnelOpen && (
        <CreateFunnelDialog
          onClose={() => setCreateFunnelOpen(false)}
          onSaved={(id) => {
            flow.setFunnelId(id);
            setCreateFunnelOpen(false);
          }}
          workspaceId={workspaceId}
        />
      )}
    </div>
  );
}

export function Component() {
  const { user, workspaceId } = useAuth();
  const [params] = useSearchParams();
  const reconnectId = params.get("reconnect") ?? "";
  return (
    <ConnectChannelPage
      key={`${user?.id}:${workspaceId}:${reconnectId}`}
      reconnectId={reconnectId}
    />
  );
}
