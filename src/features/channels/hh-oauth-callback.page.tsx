import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router";

import { useAuth } from "@/features/auth";
import { CreateFunnelDialog, useListFunnels } from "@/features/funnels";
import { ROUTES, channelDetailsPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import type { ValidatedChannel } from "./api/channels-api";
import {
  channelProfileField,
  providerDetails,
} from "./model/channel-presentation";
import type { HhOAuthScope } from "./model/hh-oauth";
import { useHhOAuthCallback } from "./model/use-hh-oauth-callback";
import { ChannelNameField } from "./ui/channel-name-field";
import { ChannelIdentity, ConnectFunnelStep } from "./ui/connect-funnel-step";

const startPath = `${ROUTES.CHANNELS_CONNECT}?provider=hh`;

function ReviewChannel({
  workspaceId,
  canCreateFunnel,
  profile,
  busy,
  finish,
}: {
  workspaceId: string;
  canCreateFunnel: boolean;
  profile: ValidatedChannel;
  busy: boolean;
  finish: ReturnType<typeof useHhOAuthCallback>["finish"];
}) {
  const navigate = useNavigate();
  const funnels = useListFunnels(workspaceId);
  const [name, setName] = useState(
    (channelProfileField(profile.profile, "name") ?? "").slice(0, 120),
  );
  const [nameError, setNameError] = useState(false);
  const [funnelId, setFunnelId] = useState<string | null>();
  const [creating, setCreating] = useState(false);

  return (
    <>
      <ConnectFunnelStep
        provider="hh"
        verified={profile}
        nameField={
          <ChannelNameField
            disabled={busy}
            invalid={nameError}
            isHh
            onChange={(value) => {
              setName(value);
              setNameError(false);
            }}
            value={name}
          />
        }
        connecting={busy}
        canCreateFunnel={canCreateFunnel}
        funnels={funnels.data ?? []}
        funnelsError={funnels.isError}
        loadingFunnels={funnels.isPending}
        funnelId={funnelId}
        onFunnelChange={setFunnelId}
        onCreateFunnel={() => setCreating(true)}
        onRetryFunnels={() => void funnels.refetch()}
        onBack={() => void navigate(startPath, { replace: true })}
        onFinish={() => {
          if (!name.trim()) return setNameError(true);
          finish({
            name: name.trim(),
            ...(funnelId === undefined ? {} : { funnel_id: funnelId }),
          });
        }}
      />
      {creating && canCreateFunnel && (
        <CreateFunnelDialog
          workspaceId={workspaceId}
          onClose={() => setCreating(false)}
          onSaved={(id) => {
            setFunnelId(id);
            setCreating(false);
          }}
        />
      )}
    </>
  );
}

function Callback({
  scope,
  canCreateFunnel,
}: {
  scope: HhOAuthScope;
  canCreateFunnel: boolean;
}) {
  const { t } = useTranslation("channels");
  const { channelId, error, profile, busy, finish } = useHhOAuthCallback(scope);
  if (!profile && !error)
    return (
      <p className="text-sm text-muted" role="status">
        {t("checkingConnection")}
      </p>
    );
  if (profile && !channelId && !error) {
    return (
      <ReviewChannel
        workspaceId={scope.workspaceId}
        canCreateFunnel={canCreateFunnel}
        profile={profile}
        busy={busy}
        finish={finish}
      />
    );
  }

  return (
    <>
      <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
        <img alt="" className="size-6" src={providerDetails("hh").icon} />
        {t(channelId ? "reconnectTitle" : "headHunter")}
      </h1>
      <Card className="mt-4 space-y-5 border-0 p-4 sm:p-6">
        {error ? (
          <p className="text-sm leading-6 text-danger" role="alert">
            {t(error)}
          </p>
        ) : (
          profile && (
            <>
              <ChannelIdentity provider="hh" verified={profile} />
              <p className="text-sm leading-6 text-muted">
                {t("hhOAuthReconnect")}
              </p>
            </>
          )
        )}
        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
          {!busy && (
            <Button asChild variant="outline">
              <Link
                replace
                to={
                  channelId && !error
                    ? channelDetailsPath(channelId)
                    : ROUTES.CHANNELS
                }
              >
                {t(error ? "backToChannels" : "cancel")}
              </Link>
            </Button>
          )}
          {error ? (
            <Button asChild>
              <Link
                replace
                to={channelId ? channelDetailsPath(channelId) : startPath}
              >
                {t(channelId ? "hhOAuthReturn" : "hhOAuthRestart")}
              </Link>
            </Button>
          ) : (
            <Button disabled={busy} onClick={() => finish()}>
              {t(busy ? "reconnecting" : "reconnectSubmit")}
            </Button>
          )}
        </div>
      </Card>
    </>
  );
}

export function Component() {
  const { user, workspaceId, workspaces } = useAuth();
  const { t } = useTranslation("channels");
  const role = workspaces.find((item) => item.id === workspaceId)?.role;
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 text-ink sm:px-6">
      {user && workspaceId && (role === "owner" || role === "admin") ? (
        <Callback
          key={`${user.id}:${workspaceId}`}
          scope={{ userId: user.id, workspaceId }}
          canCreateFunnel={role === "owner"}
        />
      ) : (
        <p role="alert">{t("unavailable")}</p>
      )}
    </main>
  );
}
