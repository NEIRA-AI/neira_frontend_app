import { ExternalLink } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import { channelErrorCode } from "../model/channel-error";
import {
  channelProfileField,
  providerDetails,
} from "../model/channel-presentation";
import { useTelegramPremiumConnection } from "../model/use-telegram-premium-connection";

const requestStatusLabels = {
  waiting_start: "premiumWaitingStart",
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

export function TelegramPremiumStep({
  userId,
  workspaceId,
  reconnectChannel,
}: {
  userId: string;
  workspaceId: string;
  reconnectChannel?: { id: string; name: string };
}) {
  const { t } = useTranslation("channels");
  const nameInputId = useId();
  const [name, setName] = useState("");
  const provider = providerDetails("telegram_premium");
  const { create, confirm, status, request, url } =
    useTelegramPremiumConnection(
      workspaceId,
      userId,
      Boolean(reconnectChannel),
    );
  const profileName = channelProfileField(request?.profile ?? {}, "name");
  const username = channelProfileField(request?.profile ?? {}, "username");
  const expired = request?.status === "expired";
  const completed = request?.status === "completed";
  const error = create.error ?? confirm.error;
  const errorLabel = error ? failureLabel(error) : null;

  function createLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    confirm.reset();
    create.mutate(
      reconnectChannel
        ? { channel_id: reconnectChannel.id }
        : { name: name.trim() || undefined },
    );
  }

  return (
    <>
      <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
        <img alt="" className="size-6 object-contain" src={provider.icon} />
        {t("telegramPremium")}
      </h1>
      <Card className="mt-4 space-y-5 border-0 p-4 sm:p-6">
        {reconnectChannel && (
          <p className="text-sm text-muted">
            {t("premiumReconnectAccount", { name: reconnectChannel.name })}
          </p>
        )}
        {(!request || expired || errorLabel === "premiumExpired") && (
          <form className="space-y-4" onSubmit={createLink}>
            {!reconnectChannel && (
              <div>
                <label
                  className="mb-1.5 block text-sm font-medium"
                  htmlFor={nameInputId}
                >
                  {t("channelName")}
                </label>
                <Input
                  autoComplete="off"
                  id={nameInputId}
                  maxLength={120}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t("premiumNamePlaceholder")}
                  value={name}
                />
              </div>
            )}
            <Button disabled={create.isPending} type="submit">
              {t(request ? "premiumNewLink" : "premiumGetLink")}
            </Button>
          </form>
        )}
        {request && (
          <div className="space-y-3">
            <div
              className="space-y-2 rounded-xl bg-subtle px-4 py-3"
              role="status"
            >
              <p className="text-sm">
                {t(requestStatusLabels[request.status])}
              </p>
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
                    <li key={permission}>{t(permissionLabels[permission])}</li>
                  ))}
                </ul>
              ) : null}
            </div>
            {url &&
              !expired &&
              !completed &&
              errorLabel !== "premiumExpired" && (
                <Button asChild variant="outline">
                  <a href={url} rel="noreferrer" target="_blank">
                    {t("premiumOpenTelegram")}
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                </Button>
              )}
            {status.isError && !expired && !completed && (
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
            {request.status === "ready" && errorLabel !== "premiumExpired" && (
              <Button
                disabled={confirm.isPending}
                onClick={() => confirm.mutate(request.id)}
                size="sm"
                variant="outline"
              >
                {t("premiumRetryVerification")}
              </Button>
            )}
          </div>
        )}
        {errorLabel && (
          <p className="text-sm text-danger" role="alert">
            {t(errorLabel)}
          </p>
        )}
      </Card>
    </>
  );
}
