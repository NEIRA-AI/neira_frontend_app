import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import type { GoogleCalendarOAuthOutcome } from "../api/tools-api";
import { useDisconnectGoogleCalendar } from "../model/use-disconnect-google-calendar";
import { useGoogleCalendarConnection } from "../model/use-google-calendar-connection";
import { useStartGoogleCalendarOAuth } from "../model/use-start-google-calendar-oauth";
import { ToolIcon } from "./tool-icon";

export function GoogleCalendarAccount({
  workspaceId,
  connection,
  oauthOutcome,
  agentId,
  disabled = false,
}: {
  workspaceId: string;
  connection: ReturnType<typeof useGoogleCalendarConnection>;
  oauthOutcome?: GoogleCalendarOAuthOutcome;
  agentId?: string;
  disabled?: boolean;
}) {
  const { t, i18n } = useTranslation("tools");
  const [dismissedOutcome, setDismissedOutcome] = useState(false);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const [failedAvatar, setFailedAvatar] = useState<string>();
  const authorize = useStartGoogleCalendarOAuth();
  const disconnect = useDisconnectGoogleCalendar(workspaceId);
  const status = connection.data?.status;
  const connected = !connection.isError && status === "connected";
  const bookingReady = connected && Boolean(connection.data?.account_key);
  const primary = connection.data?.calendars?.find(
    (calendar) => calendar.primary,
  );
  const account = primary?.id.includes("@") ? primary.id : primary?.name;
  const connectedAt = connection.data?.connected_at;
  const avatar = connection.data?.avatar_url;
  const unavailable = connection.isError || status === "unavailable";
  const busy = disabled || authorize.isPending || disconnect.isPending;
  const manageWorkspace = !agentId;
  const canDisconnect = Boolean(connection.data?.linked);
  const confirming = canDisconnect && confirmDisconnect;
  const canAuthorize =
    !unavailable &&
    status &&
    status !== "not_configured" &&
    (!bookingReady || manageWorkspace);
  const outcome =
    !dismissedOutcome && oauthOutcome !== "connected"
      ? oauthOutcome
      : undefined;
  const problem = connection.data?.problem;
  const notice = connection.isPending
    ? undefined
    : authorize.isError
      ? t("googleCalendar.startFailed")
      : disconnect.isError
        ? t("googleCalendar.disconnectFailed")
        : unavailable
          ? t(
              problem
                ? `googleCalendar.problem_${problem}`
                : "googleCalendar.loadFailed",
            )
          : outcome
            ? t(`googleCalendar.oauth_${outcome}`)
            : status === "reconnect_required"
              ? t("googleCalendar.reconnectHint")
              : connected && !bookingReady
                ? t("googleCalendar.grantBookingHint")
                : undefined;

  return (
    <section aria-label={t("googleCalendar.account")} className="space-y-3">
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-3 rounded-2xl border border-line px-4 py-3.5">
        <div className="flex min-w-0 flex-[1_1_13rem] items-center gap-3.5">
          {connected && (account || avatar) ? (
            <span
              aria-hidden="true"
              className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-info-soft text-base font-semibold text-ink"
            >
              {account?.slice(0, 1).toLocaleUpperCase()}
              {avatar && avatar !== failedAvatar && (
                <img
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                  onError={() => setFailedAvatar(avatar)}
                  referrerPolicy="no-referrer"
                  src={avatar}
                />
              )}
            </span>
          ) : (
            <ToolIcon icon="google_calendar" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold break-words">
              {connected && account ? account : t("googleCalendar.account")}
            </p>
            {connection.isPending ? (
              <p className="mt-1 text-xs text-muted-strong" role="status">
                {t("googleCalendar.loading")}
              </p>
            ) : confirming ? (
              <p
                className="mt-0.5 text-[13px] leading-5 text-muted"
                role="status"
              >
                {t("googleCalendar.disconnectConfirm")}
              </p>
            ) : connected && bookingReady && connectedAt ? (
              <p className="mt-0.5 text-[13px] leading-5 text-muted">
                {t("googleCalendar.connectedAt", {
                  date: new Intl.DateTimeFormat(i18n.resolvedLanguage, {
                    dateStyle: "long",
                  }).format(new Date(connectedAt)),
                })}
              </p>
            ) : status && !connection.isError && !bookingReady ? (
              <Badge
                className="mt-1 max-w-full leading-4 whitespace-normal"
                tone={
                  unavailable || status === "reconnect_required"
                    ? "warning"
                    : "neutral"
                }
              >
                {t(
                  connected
                    ? "googleCalendar.readOnly"
                    : `googleCalendar.${status}`,
                )}
              </Badge>
            ) : null}
          </div>
        </div>
        {(canAuthorize || unavailable || canDisconnect) && (
          <div className="flex flex-wrap items-center gap-2">
            {canAuthorize && !confirming && (
              <Button
                disabled={busy}
                onClick={() => {
                  disconnect.reset();
                  setFailedAvatar(undefined);
                  setDismissedOutcome(true);
                  authorize.mutate(agentId, {
                    onSuccess: ({ authorization_url }) =>
                      window.location.assign(authorization_url),
                  });
                }}
                size="sm"
                variant={bookingReady ? "outline" : "primary"}
              >
                {t(
                  authorize.isPending
                    ? "googleCalendar.openingGoogle"
                    : status === "disconnected"
                      ? "googleCalendar.connect"
                      : connected && !bookingReady
                        ? "googleCalendar.grantBooking"
                        : "googleCalendar.reconnect",
                )}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Button>
            )}
            {unavailable && !confirming && (
              <Button
                disabled={busy || connection.isFetching}
                onClick={() => {
                  setDismissedOutcome(true);
                  void connection.refetch();
                }}
                size="sm"
                variant="outline"
              >
                <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
                {t("retry")}
              </Button>
            )}
            {confirming && (
              <Button
                disabled={busy}
                onClick={() => setConfirmDisconnect(false)}
                size="sm"
                variant="outline"
              >
                {t("googleCalendar.cancel")}
              </Button>
            )}
            {canDisconnect && (
              <Button
                className={
                  confirming
                    ? undefined
                    : "border-danger/35 text-danger hover:bg-danger-soft"
                }
                disabled={busy}
                onClick={() => {
                  if (!confirming) {
                    setConfirmDisconnect(true);
                    return;
                  }
                  authorize.reset();
                  setDismissedOutcome(true);
                  disconnect.mutate(undefined, {
                    onSuccess: () => setConfirmDisconnect(false),
                  });
                }}
                size="sm"
                variant={confirming ? "danger" : "outline"}
              >
                {t(
                  disconnect.isPending
                    ? "googleCalendar.disconnecting"
                    : "googleCalendar.disconnect",
                )}
              </Button>
            )}
          </div>
        )}
      </div>
      {notice && (
        <p
          className={`text-sm leading-6 ${authorize.isError || disconnect.isError || (outcome && !unavailable) ? "text-danger" : "text-muted-strong"}`}
          role="status"
        >
          {notice}
        </p>
      )}
    </section>
  );
}
