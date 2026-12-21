import { useTranslation } from "react-i18next";

import type { WazzupAccount } from "../api/wazzup-api";
import { wazzupFailureKey } from "../model/channel-error";
import { useDeleteWazzupAccount } from "../model/use-delete-wazzup-account";
import { ChannelConfirmationDialog } from "./channel-action-dialog";

export function WazzupDeleteAccountDialog({
  account,
  userId,
  workspaceId,
  onClose,
  onDeleted,
}: {
  account: WazzupAccount;
  userId: string;
  workspaceId: string;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const { t } = useTranslation("channels");
  const remove = useDeleteWazzupAccount(workspaceId, userId, account.id);

  return (
    <ChannelConfirmationDialog
      busy={remove.isPending}
      confirmLabel={t("delete")}
      description={t("wazzupDeleteDescription", { name: account.name })}
      error={
        remove.isError
          ? t(wazzupFailureKey(remove.error) ?? "wazzupDeleteFailed")
          : undefined
      }
      onClose={onClose}
      onConfirm={() => remove.mutate(undefined, { onSuccess: onDeleted })}
      title={t("wazzupDeleteTitle")}
    />
  );
}
