import { Copy, ExternalLink, LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import { channelErrorCode } from "../model/channel-error";
import {
  channelProfileField,
  providerDetails,
} from "../model/channel-presentation";
import type { useTelegramPremiumConnection } from "../model/use-telegram-premium-connection";

const requestStatusLabels = {
  waiting_start: null,
  waiting_telegram: "premiumWaitingTelegram",
  missing_permissions: "premiumMissingPermissions",
  ready: "premiumReady",
  expired: "premiumExpired",
  completed: "premiumCompleted",
} as const;

const permissionLabels = {
  can_reply: "premiumCanReply",
  can_read_messages: "premiumCanReadMessages",
} as const;

function failureLabel(error: unknown) {
  switch (channelErrorCode(error)) {
    case "account_already_connected":
      return "premiumAccountAlreadyConnected";
    case "channel_exists":
      return "premiumChannelExists";
    case "pairing_expired":
      return "premiumExpired";
    case "pairing_permissions_missing":
      return "premiumMissingPermissions";
    case "telegram_premium_unavailable":
    case "provider_unavailable":
      return "providerUnavailable";
    default:
      return "premiumRequestFailed";
  }
}

type TelegramPremiumStepProps = {
  connection: ReturnType<typeof useTelegramPremiumConnection>;
  onBack: () => void;
} & (
  | { reconnectChannelName: string }
  | {
      name: string;
      onNameChange: (name: string) => void;
      onContinue: () => void;
    }
);

export function TelegramPremiumStep(props: TelegramPremiumStepProps) {
  const { t, i18n } = useTranslation("channels");
  const nameInputId = useId();
  const [copyResult, setCopyResult] = useState<{
    url: string;
    success: boolean;
  }>();
  const provider = providerDetails("telegram_premium");
  const { create, confirm, status, request, url, completedId, refreshLink } =
    props.connection;
  const reconnecting = "reconnectChannelName" in props;
  const profileName = channelProfileField(request?.profile ?? {}, "name");
  const username = channelProfileField(request?.profile ?? {}, "username");
  const error = create.error ?? confirm.error;
  const errorLabel = error ? failureLabel(error) : null;
  const expired =
    request?.status === "expired" || errorLabel === "premiumExpired";
  const activeUrl = !expired && !completedId ? url : undefined;
  const statusLabel = request && requestStatusLabels[request.status];
  const statusFailed = status?.isError && !expired;
  const expiresAt =
    request && activeUrl
      ? new Intl.DateTimeFormat(i18n.language, {
          dateStyle: "short",
          timeStyle: "short",
        }).format(new Date(request.expires_at))
      : null;

  async function copyLink(link: string) {
    try {
      await navigator.clipboard.writeText(link);
      setCopyResult({ url: link, success: true });
    } catch {
      setCopyResult({ url: link, success: false });
    }
  }

  return (
    <>
      <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
        <img alt="" className="size-6 object-contain" src={provider.icon} />
        {t("telegramPremium")}
      </h1>
      <Card className="mt-4 space-y-5 border-0 p-4 sm:p-6">
        {reconnecting ? (
          <p className="text-sm text-muted">
            {t("premiumReconnectAccount", { name: props.reconnectChannelName })}
          </p>
        ) : (
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              htmlFor={nameInputId}
            >
              {t("channelName")}
            </label>
            <Input
              autoComplete="off"
              className="border-transparent bg-subtle"
              id={nameInputId}
              maxLength={120}
              onChange={(event) => props.onNameChange(event.target.value)}
              placeholder={t("namePlaceholder")}
              value={props.name}
            />
          </div>
        )}
        {activeUrl ? (
          <div className="space-y-2">
            <p className="text-sm font-medium">{t("premiumLink")}</p>
            <div className="flex min-w-0 items-center gap-2 rounded-xl bg-subtle px-3 py-2 sm:px-4">
              <p className="min-w-0 flex-1 select-text break-all font-mono text-sm">
                {activeUrl}
              </p>
              <Button
                aria-label={t("premiumCopyLink")}
                className="size-9 shrink-0 p-0 text-brand"
                onClick={() => void copyLink(activeUrl)}
                size="sm"
                title={t("premiumCopyLink")}
                variant="ghost"
              >
                <Copy aria-hidden="true" className="size-4" />
              </Button>
              <Button
                asChild
                className="size-9 shrink-0 p-0 text-brand"
                size="sm"
                variant="ghost"
              >
                <a
                  aria-label={t("premiumOpenTelegram")}
                  href={activeUrl}
                  rel="noreferrer"
                  target="_blank"
                  title={t("premiumOpenTelegram")}
                >
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </Button>
            </div>
            {expiresAt && (
              <p className="text-xs text-muted">
                {t("premiumLinkExpiresAt", { date: expiresAt })}
              </p>
            )}
            {copyResult?.url === activeUrl && (
              <p className="text-sm text-muted" role="status">
                {t(
                  copyResult.success
                    ? "premiumLinkCopied"
                    : "premiumLinkCopyFailed",
                )}
              </p>
            )}
          </div>
        ) : !completedId &&
          !request &&
          (create.isPending || (!reconnecting && !create.error)) ? (
          <p className="text-sm text-muted" role="status">
            {t("premiumLinkLoading")}
          </p>
        ) : null}
        {completedId && (
          <p className="text-sm text-muted" role="status">
            {t("premiumCompleted")}
          </p>
        )}
        {request && !completedId && (statusLabel || statusFailed) && (
          <div className="space-y-3">
            {statusLabel && (
              <div
                className="space-y-2 rounded-xl bg-subtle px-4 py-3"
                role="status"
              >
                <p className="text-sm">{t(statusLabel)}</p>
                {(profileName || username) && (
                  <p className="text-sm text-muted">
                    {[profileName, username && `@${username}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                {request.missing_permissions?.length ? (
                  <ul className="list-disc space-y-1 pl-5 text-sm">
                    {request.missing_permissions.map((permission) => (
                      <li key={permission}>
                        {t(permissionLabels[permission])}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            )}
            {statusFailed && (
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-danger" role="alert">
                  {t("premiumStatusFailed")}
                </p>
                <Button
                  disabled={status.isFetching}
                  onClick={() => void status.refetch()}
                  size="sm"
                  variant="outline"
                >
                  {t("retry")}
                </Button>
              </div>
            )}
            {request.status === "ready" && !expired && (
              <Button
                disabled={confirm.isPending || create.isPending}
                onClick={() => confirm.mutate(request.id)}
                size="sm"
                variant="outline"
              >
                {t("premiumRetryVerification")}
              </Button>
            )}
          </div>
        )}
        {errorLabel && !completedId && (
          <p className="text-sm text-danger" role="alert">
            {t(errorLabel)}
          </p>
        )}
        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
          <Button onClick={props.onBack} variant="secondary">
            {t("back")}
          </Button>
          {completedId ? (
            !reconnecting && (
              <Button onClick={props.onContinue}>{t("continue")}</Button>
            )
          ) : (
            <Button
              disabled={create.isPending || confirm.isPending}
              onClick={refreshLink}
            >
              {create.isPending && (
                <LoaderCircle
                  aria-hidden="true"
                  className="size-4 animate-spin"
                />
              )}
              {t(
                reconnecting && !request ? "premiumGetLink" : "premiumNewLink",
              )}
            </Button>
          )}
        </div>
      </Card>
    </>
  );
}
