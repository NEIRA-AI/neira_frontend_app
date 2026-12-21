import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  LoaderCircle,
  MoreVertical,
  Plus,
  Settings2,
  Trash2,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { wazzupAccountPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import type { WazzupAccount } from "../api/wazzup-api";
import whatsappIcon from "../assets/whatsapp.svg";
import type { ChannelNoticeSink } from "../model/channel-notice";
import { useCheckWazzupAccount } from "../model/use-check-wazzup-account";
import { WazzupStatusBadge } from "./channel-presentation";
import { WazzupDeleteAccountDialog } from "./wazzup-delete-account-dialog";

export function WazzupAccountsList({
  accounts,
  loading,
  error,
  userId,
  workspaceId,
  notify,
  onBack,
  onRetry,
  onAddAccount,
}: {
  accounts: WazzupAccount[];
  loading: boolean;
  error: boolean;
  userId: string;
  workspaceId: string;
  notify: ChannelNoticeSink;
  onBack: () => void;
  onRetry: () => void;
  onAddAccount: () => void;
}) {
  const { t } = useTranslation("channels");
  const check = useCheckWazzupAccount(workspaceId, userId, notify);
  const [deleting, setDeleting] = useState<WazzupAccount | null>(null);

  return (
    <Card className="mt-4 space-y-4 border-0 p-4 sm:p-6">
      <h2 className="font-semibold text-ink">{t("wazzupChooseAccount")}</h2>
      {loading && (
        <p className="text-sm text-muted" role="status">
          {t("loading")}
        </p>
      )}
      {error && (
        <div className="flex flex-wrap items-center gap-2" role="alert">
          <p className="text-sm text-danger">{t("wazzupAccountLoadError")}</p>
          <Button onClick={onRetry} size="sm" variant="outline">
            {t("retry")}
          </Button>
        </div>
      )}
      {accounts.length > 0 && (
        <ul className="divide-y divide-line">
          {accounts.map((account) => (
            <li
              className="flex h-20 items-stretch hover:bg-subtle/50"
              key={account.id}
            >
              <Link
                className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_6rem] items-center gap-2 rounded-lg px-2 focus-visible:outline-2 focus-visible:outline-brand sm:px-5"
                to={wazzupAccountPath(account.id)}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <img
                    alt=""
                    className="size-8 shrink-0 object-contain"
                    src={whatsappIcon}
                  />
                  <span className="truncate text-sm font-semibold text-ink">
                    {account.name}
                  </span>
                </span>
                <span className="justify-self-start">
                  <WazzupStatusBadge
                    state={account.is_active ? "active" : "inactive"}
                  />
                </span>
              </Link>
              <div className="flex shrink-0 items-center px-2">
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <button
                      aria-label={t("wazzupAccountActions", {
                        name: account.name,
                      })}
                      className="flex size-9 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                      type="button"
                    >
                      {check.isPending && check.variables === account.id ? (
                        <LoaderCircle
                          aria-hidden="true"
                          className="size-4 motion-safe:animate-spin"
                        />
                      ) : (
                        <MoreVertical aria-hidden="true" className="size-4" />
                      )}
                    </button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      align="end"
                      className="z-50 min-w-52 rounded-xl border border-line bg-surface p-1 text-sm text-ink shadow-xl"
                      sideOffset={6}
                    >
                      <DropdownMenu.Item asChild>
                        <Link
                          className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-3 outline-none data-highlighted:bg-brand-soft"
                          to={wazzupAccountPath(account.id)}
                        >
                          <Settings2 aria-hidden="true" className="size-4" />
                          {t("settings")}
                        </Link>
                      </DropdownMenu.Item>
                      <DropdownMenu.Item
                        className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-3 outline-none data-disabled:opacity-50 data-highlighted:bg-brand-soft data-highlighted:text-brand-strong"
                        disabled={check.isPending}
                        onSelect={() => check.mutate(account.id)}
                      >
                        <Wifi aria-hidden="true" className="size-4" />
                        {t("check")}
                      </DropdownMenu.Item>
                      <DropdownMenu.Separator className="my-1 h-px bg-line" />
                      <DropdownMenu.Item
                        className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-danger outline-none data-highlighted:bg-danger-soft"
                        onSelect={() => setDeleting(account)}
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                        {t("delete")}
                      </DropdownMenu.Item>
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              </div>
            </li>
          ))}
        </ul>
      )}
      {accounts.length > 0 && (
        <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-4">
          <Button onClick={onBack} variant="secondary">
            {t("back")}
          </Button>
          <Button onClick={onAddAccount} variant="outline">
            <Plus aria-hidden="true" className="size-4" />
            {t("wazzupAddAccount")}
          </Button>
        </div>
      )}
      {deleting && (
        <WazzupDeleteAccountDialog
          account={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={() => {
            setDeleting(null);
            notify({ kind: "success", message: t("wazzupDeleteSuccess") });
          }}
          userId={userId}
          workspaceId={workspaceId}
        />
      )}
    </Card>
  );
}
