import { ChevronLeft } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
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

import { providerDetails } from "./model/channel-presentation";
import { channelErrorCode, channelFailureKey } from "./model/channel-error";
import { useChannelNotice } from "./model/use-channel-notice";
import { useChannel } from "./model/use-channel";
import { useConnectChannelFlow } from "./model/use-connect-channel-flow";
import { useInstagramOAuth } from "./model/use-instagram-oauth";
import { useTelegramPremiumConnection } from "./model/use-telegram-premium-connection";
import { useUpdateChannel } from "./model/use-update-channel";
import { useWazzupConnectFlow } from "./model/use-wazzup-connect-flow";
import { ChannelNoticeToast } from "./ui/channel-notice";
import { ChooseProviderStep } from "./ui/choose-provider-step";
import { ConnectFunnelStep } from "./ui/connect-funnel-step";
import { ConnectGuideDrawer } from "./ui/connect-guide-drawer";
import { ConnectProgress } from "./ui/connect-progress";
import { InstagramSetupStep } from "./ui/instagram-setup-step";
import { SetupChannelStep } from "./ui/setup-channel-step";
import { TelegramPremiumStep } from "./ui/telegram-premium-step";
import { WazzupAccountsList } from "./ui/wazzup-accounts-list";
import { WazzupSetupStep } from "./ui/wazzup-setup-step";

function ConnectChannelPage({
  reconnectId,
  openWazzupAccounts,
  openInstagram,
  initialInstagramAttemptId,
}: {
  reconnectId: string;
  openWazzupAccounts: boolean;
  openInstagram: boolean;
  initialInstagramAttemptId: string;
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
  const [instagramAttemptId, setInstagramAttemptId] = useState(
    initialInstagramAttemptId,
  );
  const autoConfirmedInstagramAttempt = useRef<string | null>(null);
  const flow = useConnectChannelFlow(
    workspace,
    notify,
    openWazzupAccounts
      ? "whatsapp_wazzup"
      : openInstagram
        ? "instagram_official"
        : null,
  );
  const { advanceToFunnel, completePremiumSetup, premiumChannelId } = flow;
  const isPremium = flow.provider === "telegram_premium";
  const isWazzup = flow.provider === "whatsapp_wazzup";
  const instagramChannel =
    reconnectChannel?.provider === "instagram_official"
      ? reconnectChannel
      : undefined;
  const instagramEnabled =
    canManage &&
    Boolean(
      instagramChannel ||
      (!reconnectId &&
        flow.step >= 2 &&
        flow.provider === "instagram_official"),
    );
  const instagram = useInstagramOAuth(
    workspace,
    user?.id ?? "",
    instagramEnabled ? instagramAttemptId : "",
  );
  const instagramResult = instagram.attempt.data;
  const instagramReady =
    instagramResult?.status === "ready" && Boolean(instagramResult.external_id);
  const instagramReconnectChannelId =
    instagramChannel?.id ?? instagramResult?.channel_id;
  const instagramReconnecting = Boolean(instagramReconnectChannelId);
  const completedInstagram =
    instagramResult?.status === "confirmed" ? instagramResult.channel_id : null;
  const instagramChecking =
    instagram.start.isPending ||
    instagram.confirm.isPending ||
    Boolean(completedInstagram);
  const { mutate: confirmInstagram } = instagram.confirm;
  let instagramError: string | null = null;
  if (instagramResult?.status === "expired") {
    instagramError = t("instagramOAuthExpired");
  } else if (
    instagramResult?.status === "failed" ||
    instagram.start.isError ||
    instagram.attempt.isError ||
    instagram.confirm.isError
  ) {
    instagramError = t(
      channelFailureKey(
        instagramResult?.error_code ??
          channelErrorCode(
            instagram.confirm.error ??
              instagram.start.error ??
              instagram.attempt.error,
          ),
      ) ?? "instagramOAuthError",
    );
  }
  const wazzupEnabled =
    canManage && !reconnectId && flow.step === 2 && isWazzup;
  const wazzup = useWazzupConnectFlow(workspace, user?.id ?? "", wazzupEnabled);
  const tokenProvider =
    flow.provider === "telegram_bot" || flow.provider === "vk_community"
      ? flow.provider
      : null;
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
    if (instagramEnabled && completedInstagram) {
      void navigate(channelDetailsPath(completedInstagram), { replace: true });
    }
  }, [completedInstagram, instagramEnabled, navigate]);

  const finishInstagram = useCallback(() => {
    if (!instagramAttemptId || !instagramReady || instagramChecking) return;
    confirmInstagram(
      {
        id: instagramAttemptId,
        funnelId: instagramReconnecting ? null : flow.funnelId,
      },
      {
        onSuccess: (channel) =>
          void navigate(channelDetailsPath(channel.id), {
            replace: true,
            state: {
              channelNotice: instagramReconnecting
                ? "reconnectSuccess"
                : "connectSuccess",
            },
          }),
      },
    );
  }, [
    confirmInstagram,
    flow.funnelId,
    instagramAttemptId,
    instagramChecking,
    instagramReady,
    instagramReconnecting,
    navigate,
  ]);

  useEffect(() => {
    if (
      !instagramEnabled ||
      !instagramReconnecting ||
      !instagramReady ||
      instagramChecking ||
      autoConfirmedInstagramAttempt.current === instagramAttemptId
    ) {
      return;
    }
    autoConfirmedInstagramAttempt.current = instagramAttemptId;
    finishInstagram();
  }, [
    finishInstagram,
    instagramAttemptId,
    instagramChecking,
    instagramEnabled,
    instagramReady,
    instagramReconnecting,
  ]);

  async function startInstagram() {
    const consentTab = window.open("", "_blank");
    if (!consentTab) {
      notify({ kind: "error", message: t("instagramOAuthTabUnavailable") });
      return;
    }
    consentTab.opener = null;
    try {
      const result = await instagram.start.mutateAsync(
        instagramReconnectChannelId ?? undefined,
      );
      const url = new URL(result.authorization_url);
      if (
        url.origin !== "https://www.instagram.com" ||
        url.pathname !== "/oauth/authorize"
      ) {
        consentTab.close();
        notify({ kind: "error", message: t("instagramOAuthError") });
        return;
      }
      if (consentTab.closed) {
        notify({ kind: "error", message: t("instagramOAuthTabUnavailable") });
        return;
      }
      consentTab.location.replace(url.href);
      setInstagramAttemptId(result.attempt_id);
    } catch {
      consentTab.close();
    }
  }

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
    if (savePremium.isPending || instagramChecking) return;
    if (wazzupEnabled && wazzup.back()) return;
    if (instagramReconnectChannelId) {
      void navigate(channelDetailsPath(instagramReconnectChannelId));
    } else if (reconnectId) {
      void navigate(
        reconnectChannel ? channelDetailsPath(reconnectId) : ROUTES.CHANNELS,
      );
    } else if (openInstagram) {
      void navigate(ROUTES.CHANNELS_CONNECT, { replace: true });
    } else if (flow.step === 1) void navigate(ROUTES.CHANNELS);
    else if (openWazzupAccounts) {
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
          aria-label={t(
            reconnectId || instagramReconnecting ? "reconnect" : "connectTitle",
          )}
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
            {t(
              reconnectId || instagramReconnecting
                ? "reconnect"
                : "connectTitle",
            )}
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
                savePremium.isPending ||
                (wazzupEnabled && wazzup.checking) ||
                (instagramEnabled && instagramChecking)
              }
              onClick={back}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              {t("back")}
            </button>
            {(!reconnectId || instagramEnabled) && (
              <ConnectProgress
                step={
                  instagramEnabled
                    ? instagramReady && !instagramReconnecting
                      ? 3
                      : 2
                    : flow.step
                }
              />
            )}
          </aside>
          <section className="min-w-0">
            {reconnectId &&
              !instagramEnabled &&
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
            {instagramEnabled && (
              <>
                {instagramReady &&
                !instagramReconnecting &&
                instagramResult?.external_id ? (
                  <>
                    <ConnectFunnelStep
                      canCreateFunnel={role === "owner"}
                      connecting={instagram.confirm.isPending}
                      funnelId={flow.funnelId}
                      funnels={funnelsQuery.data ?? []}
                      funnelsError={funnelsQuery.isError}
                      loadingFunnels={funnelsQuery.isPending}
                      onBack={back}
                      onCreateFunnel={() => setCreateFunnelOpen(true)}
                      onFinish={finishInstagram}
                      onFunnelChange={flow.setFunnelId}
                      onRetryFunnels={() => void funnelsQuery.refetch()}
                      provider="instagram_official"
                      verified={{
                        external_id: instagramResult.external_id,
                        profile: instagramResult.profile,
                      }}
                    />
                    {instagramError && (
                      <p className="mt-3 text-sm text-danger" role="alert">
                        {instagramError}
                      </p>
                    )}
                  </>
                ) : (
                  <InstagramSetupStep
                    accountName={
                      instagramResult?.profile.username != null
                        ? `@${String(instagramResult.profile.username)}`
                        : instagramChannel?.name
                    }
                    checking={instagramChecking}
                    error={instagramError}
                    onBack={back}
                    onCheck={() =>
                      instagramReady ? finishInstagram() : void startInstagram()
                    }
                    readyToReconnect={instagramReady}
                    waitingForConsent={
                      instagramResult?.status === "pending" ||
                      instagramResult?.status === "processing"
                    }
                  />
                )}
              </>
            )}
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
                onSubmit={(event) => void flow.checkCredentials(event)}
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
                  onFinish={
                    isPremium ? finishPremium : () => void flow.finish()
                  }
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
        flow.provider !== "instagram_official" &&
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
  const openWazzupAccounts =
    !reconnectId && params.get("provider") === "whatsapp_wazzup";
  const openInstagram = params.get("provider") === "instagram_official";
  const instagramAttemptId = openInstagram
    ? (params.get("instagram_attempt_id") ?? "")
    : "";
  return (
    <ConnectChannelPage
      key={`${user?.id}:${workspaceId}:${reconnectId}:${openWazzupAccounts}:${openInstagram}:${instagramAttemptId}`}
      initialInstagramAttemptId={instagramAttemptId}
      openInstagram={openInstagram}
      openWazzupAccounts={openWazzupAccounts}
      reconnectId={reconnectId}
    />
  );
}
