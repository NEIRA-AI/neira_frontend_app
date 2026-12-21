import { RefreshCw, Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import { channelErrorCode, wazzupFailureKey } from "./model/channel-error";
import { useChannelNotice } from "./model/use-channel-notice";
import { useInstallWazzupWebhook } from "./model/use-install-wazzup-webhook";
import { useListChannels } from "./model/use-list-channels";
import { useReplaceWazzupKey } from "./model/use-replace-wazzup-key";
import { useSaveWazzupSelection } from "./model/use-save-wazzup-selection";
import { useWazzupAccountChannels } from "./model/use-wazzup-account-channels";
import { useWazzupAccounts } from "./model/use-wazzup-accounts";
import { ChannelNoticeToast } from "./ui/channel-notice";
import { WazzupStatusBadge } from "./ui/channel-presentation";
import { WazzupChannelSelection } from "./ui/wazzup-channel-selection";
import { WazzupDeleteAccountDialog } from "./ui/wazzup-delete-account-dialog";
import { WazzupKeySettings } from "./ui/wazzup-key-settings";

function WazzupAccountPage({
  accountId,
  userId,
  workspaceId,
}: {
  accountId: string;
  userId: string;
  workspaceId: string;
}) {
  const { t } = useTranslation("channels");
  const navigate = useNavigate();
  const { notice, notify, dismiss } = useChannelNotice();
  const accounts = useWazzupAccounts(workspaceId, userId);
  const { query: account, refresh } = useWazzupAccountChannels(
    workspaceId,
    userId,
    accountId,
  );
  const catalog = useListChannels(workspaceId);
  const save = useSaveWazzupSelection(workspaceId, userId, accountId);
  const installWebhook = useInstallWazzupWebhook(workspaceId, accountId);
  const replace = useReplaceWazzupKey(workspaceId, userId, accountId);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [keyError, setKeyError] = useState<
    ReturnType<typeof wazzupFailureKey> | "wazzupReplaceFailed"
  >(null);
  const metadata =
    account.data ?? accounts.data?.find((item) => item.id === accountId);
  const channels = account.data?.channels;
  const visibleIds = new Set(channels?.map((channel) => channel.channel_id));
  const missingSelection = Boolean(
    channels &&
    catalog.data?.some(
      (channel) =>
        channel.wazzup_account_id === accountId &&
        !visibleIds.has(channel.external_id),
    ),
  );
  const busy =
    account.isFetching ||
    save.isPending ||
    replace.isPending ||
    installWebhook.isPending;
  const loadError = account.isError
    ? t(wazzupFailureKey(account.error) ?? "wazzupChannelsLoadError")
    : null;
  const missing =
    channelErrorCode(account.error) === "wazzup_account_not_found";
  const canEdit = Boolean(metadata) && !missing;

  function reconnectWebhook() {
    installWebhook.mutate(undefined, {
      onError: (error) =>
        notify({
          kind: "error",
          message: t(wazzupFailureKey(error) ?? "wazzupWebhookUpdateFailed"),
        }),
      onSuccess: () =>
        notify({ kind: "success", message: t("wazzupWebhookUpdated") }),
    });
  }

  function replaceKey(apiKey: string, onReplaced: () => void) {
    setKeyError(null);
    replace.mutate(
      { api_key: apiKey },
      {
        onSuccess: () => {
          onReplaced();
          replace.reset();
          notify({ kind: "success", message: t("wazzupKeyReplaced") });
        },
        onError: (error) => {
          setKeyError(wazzupFailureKey(error) ?? "wazzupReplaceFailed");
          replace.reset();
        },
      },
    );
  }

  return (
    <div className="min-h-full bg-page text-ink">
      <ChannelNoticeToast notice={notice} onDismiss={dismiss} />
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <nav
          aria-label={t("breadcrumb")}
          className="mx-auto flex h-20 w-full max-w-[900px] items-center gap-2 px-4 text-sm sm:px-6"
        >
          <Link
            className="shrink-0 text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
            to={ROUTES.CHANNELS}
          >
            {t("breadcrumb")}
          </Link>
          <span aria-hidden="true" className="text-muted">
            /
          </span>
          <span aria-current="page" className="truncate">
            {t("wazzupAccount")}
          </span>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-[900px] space-y-4 px-4 pb-12 pt-8 sm:px-6">
        {canEdit && metadata ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 sm:px-6">
              <div className="flex min-w-0 flex-wrap items-center gap-3">
                <h1 className="min-w-0 break-words text-xl font-bold sm:text-2xl">
                  {metadata.name}
                </h1>
                <WazzupStatusBadge
                  state={metadata.is_active ? "active" : "inactive"}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {(channels?.some((channel) => channel.neira_channel_id) ||
                  catalog.data?.some(
                    (channel) => channel.wazzup_account_id === accountId,
                  )) && (
                  <Button
                    disabled={busy}
                    onClick={reconnectWebhook}
                    variant="outline"
                  >
                    <RefreshCw aria-hidden="true" className="size-4" />
                    {t("wazzupWebhookReconnect")}
                  </Button>
                )}
                <Button
                  className="text-danger"
                  disabled={busy}
                  onClick={() => setConfirmDelete(true)}
                  variant="ghost"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                  {t("wazzupDelete")}
                </Button>
              </div>
            </div>
            <WazzupKeySettings
              busy={busy}
              error={keyError ? t(keyError) : null}
              onReplace={replaceKey}
            />
            <WazzupChannelSelection
              busy={busy}
              channels={channels}
              loading={account.isFetching}
              loadError={loadError}
              missingSelection={missingSelection}
              onRefresh={() => {
                save.reset();
                void refresh();
              }}
              onSave={(ids, onSaved) =>
                save.mutate(
                  { channel_ids: ids },
                  {
                    onSuccess: () => {
                      onSaved();
                      notify({
                        kind: "success",
                        message: t("wazzupSelectionSaved"),
                      });
                    },
                  },
                )
              }
              saveError={
                save.isError
                  ? t(wazzupFailureKey(save.error) ?? "wazzupSaveFailed")
                  : null
              }
            />
            {confirmDelete && (
              <WazzupDeleteAccountDialog
                account={metadata}
                onClose={() => setConfirmDelete(false)}
                onDeleted={() =>
                  void navigate(ROUTES.CHANNELS, {
                    replace: true,
                    state: { channelNotice: "wazzupDeleteSuccess" },
                  })
                }
                userId={userId}
                workspaceId={workspaceId}
              />
            )}
          </>
        ) : !missing && (accounts.isPending || account.isPending) ? (
          <p className="text-sm text-muted" role="status">
            {t("loading")}
          </p>
        ) : (
          <div>
            <p className="text-sm text-danger" role="alert">
              {t(missing ? "wazzupMissingAccount" : "wazzupAccountLoadError")}
            </p>
            {!missing && (
              <Button
                className="mt-3"
                onClick={() => {
                  void accounts.refetch();
                  void refresh();
                }}
                variant="outline"
              >
                {t("retry")}
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export function Component() {
  const { t } = useTranslation("channels");
  const { accountId } = useParams<"accountId">();
  const { user, workspaceId, workspaces } = useAuth();
  const role = workspaces.find(
    (workspace) => workspace.id === workspaceId,
  )?.role;
  if (
    !accountId ||
    !user ||
    !workspaceId ||
    (role !== "owner" && role !== "admin")
  ) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">
          {t(accountId ? "unavailable" : "wazzupMissingAccount")}
        </h1>
        <Button asChild className="mt-6">
          <Link to={ROUTES.CHANNELS}>{t("backToChannels")}</Link>
        </Button>
      </div>
    );
  }
  return (
    <WazzupAccountPage
      accountId={accountId}
      key={`${user.id}:${workspaceId}:${accountId}`}
      userId={user.id}
      workspaceId={workspaceId}
    />
  );
}
