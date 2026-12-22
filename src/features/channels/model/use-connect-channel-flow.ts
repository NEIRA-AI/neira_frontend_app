import { useCallback, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import { channelDetailsPath } from "@/shared/config/routes";

import type {
  ChannelProvider,
  ValidateChannelInput,
  ValidatedChannel,
} from "../api/channels-api";
import type { ChannelNotice } from "./channel-notice";
import { channelErrorCode, channelFailureKey } from "./channel-error";
import { useConnectChannel } from "./use-connect-channel";
import { useValidateChannel } from "./use-validate-channel";

export type ConnectStep = 1 | 2 | 3;
export type SetupError =
  | "requiredName"
  | "requiredToken"
  | "invalidGroupId"
  | ReturnType<typeof channelFailureKey>
  | "validationFailed";

export function useConnectChannelFlow(
  workspaceId: string,
  onNotice: (notice: ChannelNotice) => void,
  initialProvider: ChannelProvider | null,
) {
  const { t } = useTranslation("channels");
  const navigate = useNavigate();
  const validate = useValidateChannel(workspaceId);
  const connect = useConnectChannel(workspaceId);
  const [step, setStep] = useState<ConnectStep>(initialProvider ? 2 : 1);
  const [provider, setProvider] = useState(initialProvider);
  const [name, setName] = useState("");
  const [token, setToken] = useState("");
  const [groupId, setGroupId] = useState("");
  // Omission preserves a restored HH channel's funnel. Explicit null clears it.
  const [funnelId, setFunnelId] = useState<string | null>();
  const [verified, setVerified] = useState<ValidatedChannel | null>(null);
  const [error, setError] = useState<SetupError>(null);
  const [premiumChannelId, setPremiumChannelId] = useState<string>();
  const advanceToFunnel = useCallback(() => setStep(3), []);
  const completePremiumSetup = useCallback((channelId: string) => {
    setPremiumChannelId(channelId);
    setStep(3);
  }, []);

  function chooseProvider(next: ChannelProvider) {
    setProvider(next);
    setName("");
    setToken("");
    setGroupId("");
    setFunnelId(next === "hh" ? undefined : null);
    setVerified(null);
    setError(null);
  }

  function changeToken(next: string) {
    setToken(next);
    setVerified(null);
    setError(null);
  }

  function changeGroupId(next: string) {
    setGroupId(next);
    setVerified(null);
    setError(null);
  }

  function back() {
    if (step === 3) setStep(2);
    else if (step === 2) setStep(1);
  }

  function credentialInput(): ValidateChannelInput | null {
    if (provider === "telegram_bot" || provider === "hh") {
      return { provider, token: token.trim() };
    }
    if (provider !== "vk_community") return null;
    const group_id = Number(groupId.trim());
    if (!Number.isSafeInteger(group_id) || group_id <= 0) return null;
    return { provider, token: token.trim(), group_id };
  }

  function checkCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (validate.isPending) return;
    if (!name.trim()) {
      setError("requiredName");
      return;
    }
    if (!token.trim()) {
      setError("requiredToken");
      return;
    }
    const input = credentialInput();
    if (!input) {
      setError(
        provider === "vk_community" ? "invalidGroupId" : "validationFailed",
      );
      return;
    }
    setError(null);
    onNotice({ kind: "loading", message: t("checkingConnection") });
    validate.mutate(input, {
      onSuccess: (result) => {
        setVerified(result);
        advanceToFunnel();
        onNotice({ kind: "success", message: t("validated") });
      },
      onError: (requestError) => {
        const code = channelErrorCode(requestError);
        const nextError =
          channelFailureKey(code, input.provider) ?? "validationFailed";
        setError(nextError);
        onNotice({ kind: "error", message: t(nextError) });
      },
      onSettled: validate.reset,
    });
  }

  function finish() {
    const input = credentialInput();
    if (!verified || !input || connect.isPending) return;
    onNotice({ kind: "loading", message: t("connecting") });
    // Per-call callbacks stop when this workspace's wizard unmounts.
    connect.mutate(
      {
        ...input,
        name: name.trim(),
        ...(funnelId === undefined ? {} : { funnel_id: funnelId }),
      },
      {
        onSuccess: (saved) => {
          void navigate(channelDetailsPath(saved.id), {
            state: { channelNotice: "connectSuccess" },
          });
        },
        onError: (requestError) => {
          const code = channelErrorCode(requestError);
          onNotice({
            kind: "error",
            message: t(
              channelFailureKey(code, input.provider) ?? "connectFailed",
            ),
          });
        },
        onSettled: connect.reset,
      },
    );
  }

  return {
    step,
    provider,
    name,
    token,
    groupId,
    funnelId,
    verified,
    premiumChannelId,
    error,
    checking: validate.isPending,
    connecting: connect.isPending,
    chooseProvider,
    setName,
    changeToken,
    changeGroupId,
    setFunnelId,
    next: () => provider && setStep(2),
    advanceToFunnel,
    completePremiumSetup,
    back,
    checkCredentials,
    finish,
  };
}
