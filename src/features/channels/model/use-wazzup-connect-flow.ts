import { useState } from "react";
import { useNavigate } from "react-router";

import { wazzupAccountPath } from "@/shared/config/routes";

import type { WazzupAccountInput } from "../api/wazzup-api";
import { useCreateWazzupAccount } from "./use-create-wazzup-account";
import { useWazzupAccounts } from "./use-wazzup-accounts";

export function useWazzupConnectFlow(
  workspaceId: string,
  userId: string,
  enabled: boolean,
) {
  const navigate = useNavigate();
  const accounts = useWazzupAccounts(enabled ? workspaceId : "", userId);
  const [addingAccount, setAddingAccount] = useState(false);
  const create = useCreateWazzupAccount(workspaceId, userId);
  const showSetup =
    addingAccount || (accounts.isSuccess && !accounts.data.length);

  function back() {
    if (create.isPending) return true;
    if (addingAccount) {
      setAddingAccount(false);
      return true;
    }
    return false;
  }

  async function checkAccount(input: WazzupAccountInput) {
    try {
      const account = await create.mutateAsync(input);
      setAddingAccount(false);
      void navigate(wazzupAccountPath(account.id));
    } finally {
      create.reset();
    }
  }

  return {
    accounts,
    checking: create.isPending,
    showSetup,
    back,
    checkAccount,
    addAccount: () => setAddingAccount(true),
  };
}
