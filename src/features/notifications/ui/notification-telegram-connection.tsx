import { isAxiosError } from "axios";
import { ArrowUpRight, Send } from "lucide-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import type { NotificationSettings } from "../api/notification-settings-api";
import { useTelegramNotificationConnection } from "../model/use-telegram-notification-connection";

export function NotificationTelegramConnection({
  telegram,
  userId,
}: {
  telegram: NotificationSettings["telegram"];
  userId: string;
}) {
  const { t } = useTranslation("notifications");
  const connection = useTelegramNotificationConnection(userId);
  const primaryAction = useRef<HTMLButtonElement>(null);
  const { pending } = telegram;
  const connected = Boolean(telegram.connected_at);
  const link = connection.data?.link;
  const openUrl =
    pending && !pending.ready && link?.challenge_id === pending.id
      ? link.url
      : null;
  const botHandle = telegram.bot_username ? `@${telegram.bot_username}` : null;
  const profileName = telegram.username
    ? `@${telegram.username}`
    : telegram.display_name;
  const pendingProfile = pending?.username
    ? `@${pending.username}`
    : pending?.display_name;
  const code = isAxiosError<{ detail?: { code?: string } }>(connection.error)
    ? connection.error.response?.data?.detail?.code
    : undefined;
  const errorMessage =
    code === "notification_telegram_pairing_expired"
      ? t("telegramLinkExpired")
      : code === "notification_telegram_chat_in_use"
        ? t("telegramChatInUse")
        : t("actionError");
  const actionLabel = connected
    ? "telegramDisconnect"
    : pending?.ready
      ? "telegramConfirm"
      : openUrl
        ? "telegramOpen"
        : pending
          ? "telegramNewLink"
          : "telegramConnect";

  function runPrimaryAction() {
    if (connection.isPending) return;
    if (connected) {
      connection.mutate({ type: "disconnect" });
    } else if (pending?.ready) {
      connection.mutate({ type: "confirm", challengeId: pending.id });
    } else if (openUrl) {
      window.open(openUrl, "_blank", "noopener,noreferrer");
    } else {
      connection.mutate({ type: "start" });
    }
  }

  return (
    <section
      aria-labelledby="notification-telegram-title"
      className="rounded-2xl border border-line bg-surface px-4 py-4 sm:px-6 sm:py-5"
    >
      <div
        className={cn(
          "flex gap-x-6 gap-y-3",
          pending ? "flex-col" : "flex-wrap items-center justify-between",
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
            <Send aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2
                className="text-base font-semibold text-ink"
                id="notification-telegram-title"
              >
                {t("telegram")}
              </h2>
              {connected && (
                <Badge tone="success">{t("telegramConnected")}</Badge>
              )}
            </div>
            <p
              className="mt-0.5 truncate text-sm text-muted"
              title={profileName ?? botHandle ?? undefined}
            >
              {connected
                ? (profileName ?? t("telegramChat"))
                : (botHandle ?? t("telegramChat"))}
            </p>
          </div>
        </div>
        <div
          aria-atomic="true"
          className={pending ? "mt-1 border-t border-line pt-4" : "sr-only"}
          role="status"
        >
          {pending?.ready ? (
            <div className="min-w-0 space-y-0.5">
              <p className="break-words text-sm font-medium text-ink">
                {pendingProfile ?? t("telegramChat")}
              </p>
              <p className="text-sm text-muted">{t("telegramConfirmHint")}</p>
            </div>
          ) : pending ? (
            <p className="text-sm text-muted">
              {t(
                openUrl
                  ? "telegramAwaitingStart"
                  : "telegramPendingWithoutLink",
              )}
            </p>
          ) : (
            t(connected ? "telegramConnected" : "telegramDisconnected")
          )}
        </div>
        {(connected || telegram.available) && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              aria-busy={connection.isPending}
              aria-disabled={connection.isPending}
              className="aria-disabled:cursor-wait aria-disabled:opacity-50"
              onClick={runPrimaryAction}
              ref={primaryAction}
              size="sm"
              variant={pending ? "primary" : "outline"}
            >
              {t(actionLabel)}
              {openUrl && (
                <ArrowUpRight aria-hidden="true" className="size-4" />
              )}
            </Button>
            {pending && (pending.ready || openUrl) && (
              <Button
                disabled={connection.isPending}
                onClick={() => {
                  primaryAction.current?.focus({ preventScroll: true });
                  connection.mutate({ type: "start" });
                }}
                size="sm"
                variant="ghost"
              >
                {t("telegramNewLink")}
              </Button>
            )}
          </div>
        )}
      </div>
      {!telegram.available && (
        <p className="mt-3 text-sm text-muted">{t("telegramUnavailable")}</p>
      )}
      {connection.isError && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {errorMessage}
        </p>
      )}
    </section>
  );
}
