import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRight,
  ChevronRight,
  CircleAlert,
  GitBranch,
  Link2,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

import { amoCrmQueryKey, disconnectAmoCrm } from "../api/amocrm-api";
import { useAmoCrmConnection } from "../model/use-amocrm-connection";
import { useAmoCrmOAuth } from "../model/use-amocrm-oauth";

const setupSteps = [
  {
    title: "amocrm.mapStages",
    hint: "amocrm.mapStagesHint",
    icon: GitBranch,
    to: ROUTES.FUNNELS,
  },
  {
    title: "amocrm.linkDeal",
    hint: "amocrm.linkDealHint",
    icon: Link2,
    to: ROUTES.CONTACTS,
  },
] as const;

export function AmoCrmConnectionPanel({
  oauthOutcome,
  workspaceId,
}: {
  oauthOutcome?: "connected" | "error";
  workspaceId: string;
}) {
  const { t } = useTranslation("tools");
  const client = useQueryClient();
  const connection = useAmoCrmConnection(workspaceId);
  const authorize = useAmoCrmOAuth(workspaceId);
  const [showOAuthError, setShowOAuthError] = useState(
    oauthOutcome === "error",
  );
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const disconnect = useMutation({
    mutationFn: () => disconnectAmoCrm(workspaceId),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: amoCrmQueryKey(workspaceId) });
      setConfirmDisconnect(false);
    },
  });
  const account = connection.data?.account;
  const configured = !connection.isError && connection.data?.configured;
  const reconnect = configured && connection.data?.reconnect_required;
  const connected = Boolean(configured && account && !reconnect);
  const authorizing =
    authorize.state === "starting" || authorize.state === "waiting";
  const busy = authorizing || disconnect.isPending;
  const canDisconnect = account && !connection.isError;

  let status: {
    label: string;
    tone: "neutral" | "success" | "warning";
  } = { label: t("amocrm.disconnected"), tone: "neutral" };
  let description: string = t("amocrm.connectHint");
  if (connection.isPending) {
    description = t("amocrm.loading");
  } else if (connection.isError) {
    status = { label: t("amocrm.statusUnknown"), tone: "warning" };
    description = t("amocrm.loadError");
  } else if (!configured) {
    status = { label: t("amocrm.notConfigured"), tone: "warning" };
    description = t("amocrm.unavailable");
  } else if (reconnect) {
    status = { label: t("amocrm.needsReconnect"), tone: "warning" };
    description = t("amocrm.reconnectHint");
  } else if (connected) {
    status = { label: t("amocrm.connected"), tone: "success" };
    description = "";
  }

  const authorizationFailed =
    authorize.state === "blocked" ||
    authorize.state === "denied" ||
    authorize.state === "failed";
  const actionError =
    disconnect.isError || showOAuthError || authorizationFailed;
  const notice = disconnect.isError
    ? t("amocrm.disconnectError")
    : showOAuthError
      ? t("amocrm.oauthError")
      : authorize.state === "idle"
        ? null
        : t(`amocrm.oauth_${authorize.state}`);

  return (
    <div className="space-y-6">
      <section
        aria-label={t("amocrm.account")}
        className="overflow-hidden rounded-2xl border border-line"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 px-4 py-4">
          <div className="flex min-w-0 flex-[1_1_11rem] items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand-strong"
            >
              {account ? (
                account.name.trim().slice(0, 1).toLocaleUpperCase()
              ) : (
                <Link2 className="size-5" />
              )}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold wrap-anywhere">
                {account?.name || t("amocrm.account")}
              </h3>
              {account && (
                <p className="mt-1 text-xs wrap-anywhere text-muted-strong">
                  {t("amocrm.subdomain", { subdomain: account.subdomain })}
                </p>
              )}
            </div>
          </div>
          {!connection.isPending && (
            <Badge
              className="max-w-full leading-4 whitespace-normal"
              tone={status.tone}
            >
              {connected && (
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-current"
                />
              )}
              {status.label}
            </Badge>
          )}
          {oauthOutcome === "connected" && connected && (
            <span className="sr-only" role="status">
              {t("amocrm.oauthSuccess")}
            </span>
          )}
        </div>

        <div className="space-y-3 border-t border-line bg-page/45 px-4 py-3.5">
          {(confirmDisconnect || description) && (
            <p
              className="text-sm leading-6 text-muted-strong"
              role={
                connection.isError
                  ? "alert"
                  : connection.isPending || confirmDisconnect
                    ? "status"
                    : undefined
              }
            >
              {confirmDisconnect ? t("amocrm.disconnectConfirm") : description}
            </p>
          )}
          {(connection.isError || configured || canDisconnect) && (
            <div className="flex flex-wrap items-center gap-2">
              {connection.isError && (
                <Button
                  disabled={connection.isFetching}
                  onClick={() => void connection.refetch()}
                  size="sm"
                  variant="outline"
                >
                  <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
                  {t("retry")}
                </Button>
              )}
              {configured && !connected && !confirmDisconnect && (
                <Button
                  disabled={busy}
                  onClick={() => {
                    setShowOAuthError(false);
                    disconnect.reset();
                    void authorize.connect();
                  }}
                  size="sm"
                >
                  {t(
                    authorizing
                      ? "amocrm.opening"
                      : reconnect
                        ? "amocrm.reconnect"
                        : "amocrm.connect",
                  )}
                  {authorizing ? (
                    <LoaderCircle
                      aria-hidden="true"
                      className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
                    />
                  ) : (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  )}
                </Button>
              )}
              {connected && account && !confirmDisconnect && (
                <Button asChild size="sm" variant="outline">
                  <a
                    href={`https://${account.subdomain}.amocrm.ru`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {t("amocrm.openAccount")}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  </a>
                </Button>
              )}
              {canDisconnect && (
                <Button
                  disabled={busy}
                  onClick={() => {
                    setShowOAuthError(false);
                    if (confirmDisconnect) disconnect.mutate();
                    else setConfirmDisconnect(true);
                  }}
                  size="sm"
                  variant={confirmDisconnect ? "danger" : "ghost"}
                >
                  {t(
                    disconnect.isPending
                      ? "amocrm.disconnecting"
                      : "amocrm.disconnect",
                  )}
                </Button>
              )}
              {confirmDisconnect && (
                <Button
                  disabled={busy}
                  onClick={() => {
                    disconnect.reset();
                    setConfirmDisconnect(false);
                  }}
                  size="sm"
                  variant="outline"
                >
                  {t("amocrm.cancel")}
                </Button>
              )}
            </div>
          )}
          {notice && (
            <div
              className={cn(
                "flex items-start gap-2 text-sm leading-5",
                actionError ? "text-danger" : "text-muted-strong",
              )}
              role={actionError ? "alert" : "status"}
            >
              {actionError && (
                <CircleAlert
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0"
                />
              )}
              <p>{notice}</p>
            </div>
          )}
        </div>
      </section>

      <section aria-label={t("amocrm.setup")}>
        <h3 className="text-sm font-semibold">{t("amocrm.setup")}</h3>
        <ul className="mt-2 divide-y divide-line">
          {setupSteps.map(({ title, hint, icon: Icon, to }) => {
            const content = (
              <>
                <Icon
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{t(title)}</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted-strong">
                    {t(hint)}
                  </p>
                </div>
                {connected && (
                  <ChevronRight
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted-strong"
                  />
                )}
              </>
            );
            return (
              <li key={title}>
                {connected ? (
                  <Link
                    className="flex items-start gap-3 rounded-lg px-2 py-3 focus-visible:outline-2 focus-visible:outline-brand hover:bg-page"
                    to={to}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="flex items-start gap-3 px-2 py-3">
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
