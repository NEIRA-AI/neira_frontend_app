import { ChevronLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useSearchParams } from "react-router";

import { useAuth } from "@/features/auth";
import { CreateFunnelDialog, useListFunnels } from "@/features/funnels";
import {
  ROUTES,
  channelDetailsPath,
  wazzupAccountsPath,
} from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import {
  getTokenProvider,
  providerDetails,
} from "./model/channel-presentation";
import { useChannelNotice } from "./model/use-channel-notice";
import { useChannel } from "./model/use-channel";
import { useConnectChannelFlow } from "./model/use-connect-channel-flow";
import { useTelegramPremiumConnection } from "./model/use-telegram-premium-connection";
import { useUpdateChannel } from "./model/use-update-channel";
import { useWazzupConnectFlow } from "./model/use-wazzup-connect-flow";
import { ChannelNoticeToast } from "./ui/channel-notice";
import { ChooseProviderStep } from "./ui/choose-provider-step";
import { ConnectFunnelStep } from "./ui/connect-funnel-step";
import { ConnectGuideDrawer } from "./ui/connect-guide-drawer";
import { ConnectProgress } from "./ui/connect-progress";
import { SetupChannelStep } from "./ui/setup-channel-step";
import { TelegramPremiumStep } from "./ui/telegram-premium-step";
import { WazzupAccountsList } from "./ui/wazzup-accounts-list";
import { WazzupSetupStep } from "./ui/wazzup-setup-step";

function ConnectChannelPage({
  reconnectId,
  initialProvider,
}: {
  reconnectId: string;
  initialProvider: "whatsapp_wazzup" | "hh" | null;
}) {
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
  const flow = useConnectChannelFlow(workspace, notify, initialProvider);
  const { advanceToFunnel, completePremiumSetup, premiumChannelId } = flow;
  const isPremium = flow.provider === "telegram_premium";
  const isWazzup = flow.provider === "whatsapp_wazzup";
  const wazzupEnabled =
    canManage && !reconnectId && flow.step === 2 && isWazzup;
  const wazzup = useWazzupConnectFlow(workspace, user?.id ?? "", wazzupEnabled);
  const tokenProvider = getTokenProvider(flow.provider);
  const premiumReconnectChannel =
    reconnectChannel?.provider === "telegram_premium"
      ? reconnectChannel
      : undefined;
  const premiumSetupEnabled =
    canManage &&
    (reconnectId
      ? Boolean(premiumReconnectChannel)
      : flow.step === 2 && isPremium);
  const premium = useTelegramPremiumConnection(workspace, user?.id ?? "", {
    enabled: premiumSetupEnabled,
    reconnectChannelId: premiumReconnectChannel?.id,
  });
  const { completedId } = premium;
  const handledPremiumId = useRef<string | undefined>(undefined);
  const premiumChannelQuery = useChannel(
    workspace,
    !reconnectId && isPremium && flow.step === 3
      ? (premiumChannelId ?? "")
      : "",
  );
  const savePremium = useUpdateChannel(workspace, notify);
  const funnelProvider = isPremium ? "telegram_premium" : tokenProvider;
  const verifiedForFunnel = isPremium
    ? premiumChannelQuery.data
    : flow.verified;

  useEffect(() => {
    if (
      !premiumSetupEnabled ||
      !completedId ||
      premiumChannelId ||
      handledPremiumId.current === completedId
    ) {
      return;
    }
    handledPremiumId.current = completedId;
    if (reconnectId) {
      void navigate(channelDetailsPath(completedId), {
        replace: true,
        state: { channelNotice: "reconnectSuccess" },
      });
    } else {
      completePremiumSetup(completedId);
    }
  }, [
    completedId,
    completePremiumSetup,
    navigate,
    premiumChannelId,
    premiumSetupEnabled,
    reconnectId,
  ]);

  function back() {
    if (savePremium.isPending) return;
    if (wazzupEnabled && wazzup.back()) return;
    if (reconnectId) {
      void navigate(
        reconnectChannel ? channelDetailsPath(reconnectId) : ROUTES.CHANNELS,
      );
    } else if (flow.step === 1) void navigate(ROUTES.CHANNELS);
    else if (initialProvider && flow.step === 2) {
      void navigate(ROUTES.CHANNELS_CONNECT, { replace: true });
    } else flow.back();
  }

  function finishPremium() {
    const channel = premiumChannelQuery.data;
    if (!channel || savePremium.isPending) return;
    const name = flow.name.trim();
    const nameChanged = Boolean(name && name !== channel.name);
    const funnelChanged = flow.funnelId !== (channel.funnel_id ?? null);
    const openChannel = () =>
      void navigate(channelDetailsPath(channel.id), {
        replace: true,
        state: { channelNotice: "connectSuccess" },
      });
    if (nameChanged || funnelChanged) {
      savePremium.mutate(
        {
          id: channel.id,
          ...(nameChanged ? { name } : {}),
          ...(funnelChanged ? { funnel_id: flow.funnelId } : {}),
        },
        { onSuccess: openChannel },
      );
    } else {
      openChannel();
    }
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
              disabled={
                flow.checking ||
                flow.connecting ||
                savePremium.isPending ||
                (wazzupEnabled && wazzup.checking)
              }
              onClick={back}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              {t("back")}
            </button>
            {!reconnectId && <ConnectProgress step={flow.step} />}
          </aside>
          <section className="min-w-0">
            {reconnectId &&
              (reconnectQuery.isPending ? (
                <p className="text-sm text-muted" role="status">
                  {t("loading")}
                </p>
              ) : premiumReconnectChannel && user ? (
                <TelegramPremiumStep
                  connection={premium}
                  onBack={back}
                  reconnectChannelName={premiumReconnectChannel.name}
                />
              ) : (
                <p className="text-sm text-danger" role="alert">
                  {t("missingChannel")}
                </p>
              ))}
            {!reconnectId && flow.step === 1 && (
              <ChooseProviderStep
                onContinue={() => {
                  if (isWazzup) {
                    void navigate(wazzupAccountsPath(), { replace: true });
                  } else {
                    flow.next();
                  }
                }}
                onSelect={flow.chooseProvider}
                selected={flow.provider}
              />
            )}
            {!reconnectId && flow.step === 2 && isPremium && user && (
              <TelegramPremiumStep
                connection={premium}
                name={flow.name}
                onBack={back}
                onContinue={advanceToFunnel}
                onNameChange={flow.setName}
              />
            )}
            {wazzupEnabled && user && (
              <>
                <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
                  <img
                    alt=""
                    className="size-6 object-contain"
                    src={providerDetails("whatsapp_wazzup").icon}
                  />
                  {t("whatsappWazzup")}
                </h1>
                {wazzup.showSetup ? (
                  <WazzupSetupStep
                    checking={wazzup.checking}
                    onBack={back}
                    onCheck={wazzup.checkAccount}
                    onGuideOpen={() => setGuideOpen(true)}
                  />
                ) : (
                  <WazzupAccountsList
                    accounts={wazzup.accounts.data ?? []}
                    error={wazzup.accounts.isError}
                    loading={wazzup.accounts.isPending}
                    notify={notify}
                    onAddAccount={wazzup.addAccount}
                    onBack={back}
                    onRetry={() => void wazzup.accounts.refetch()}
                    userId={user.id}
                    workspaceId={workspace}
                  />
                )}
              </>
            )}
            {!reconnectId && flow.step === 2 && tokenProvider && (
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
                provider={tokenProvider}
                token={flow.token}
              />
            )}
            {!reconnectId &&
              flow.step === 3 &&
              funnelProvider &&
              (verifiedForFunnel ? (
                <ConnectFunnelStep
                  canCreateFunnel={role === "owner"}
                  connecting={
                    isPremium ? savePremium.isPending : flow.connecting
                  }
                  funnelId={flow.funnelId}
                  funnels={funnelsQuery.data ?? []}
                  funnelsError={funnelsQuery.isError}
                  loadingFunnels={funnelsQuery.isPending}
                  onBack={back}
                  onCreateFunnel={() => setCreateFunnelOpen(true)}
                  onFinish={isPremium ? finishPremium : flow.finish}
                  onFunnelChange={flow.setFunnelId}
                  onRetryFunnels={() => void funnelsQuery.refetch()}
                  provider={funnelProvider}
                  verified={verifiedForFunnel}
                />
              ) : isPremium && premiumChannelQuery.isError ? (
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-sm text-danger" role="alert">
                    {t("loadError")}
                  </p>
                  <Button
                    onClick={() => void premiumChannelQuery.refetch()}
                    variant="outline"
                  >
                    {t("retry")}
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted" role="status">
                  {t("loading")}
                </p>
              ))}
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
  const provider = params.get("provider");
  const initialProvider =
    !reconnectId && (provider === "whatsapp_wazzup" || provider === "hh")
      ? provider
      : null;
  return (
    <ConnectChannelPage
      key={`${user?.id}:${workspaceId}:${reconnectId}:${initialProvider}`}
      initialProvider={initialProvider}
      reconnectId={reconnectId}
    />
  );
}
