import { Info, LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type { WazzupAccountInput } from "../api/wazzup-api";
import { wazzupFailureKey } from "../model/channel-error";
import { WazzupKeyField } from "./wazzup-key-field";

export function WazzupSetupStep({
  checking,
  onBack,
  onCheck,
  onGuideOpen,
}: {
  checking: boolean;
  onBack: () => void;
  onCheck: (input: WazzupAccountInput) => Promise<void>;
  onGuideOpen: () => void;
}) {
  const { t } = useTranslation("channels");
  const keyHintId = useId();
  const [name, setName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [error, setError] = useState<
    ReturnType<typeof wazzupFailureKey> | "wazzupCreateFailed"
  >(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !apiKey.trim() || checking) return;
    setError(null);
    try {
      await onCheck({ name: name.trim(), api_key: apiKey.trim() });
    } catch (failure) {
      setError(wazzupFailureKey(failure) ?? "wazzupCreateFailed");
    }
  }

  return (
    <Card className="mt-4 border-0 p-4 sm:p-6">
      <form className="space-y-5" onSubmit={(event) => void submit(event)}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">{t("wazzupSetupTitle")}</h2>
          <Button onClick={onGuideOpen} size="sm" type="button" variant="ghost">
            <Info aria-hidden="true" className="size-4" />
            {t("howConnect")}
          </Button>
        </div>
        <div>
          <label
            className="mb-2 block text-sm font-medium"
            htmlFor="wazzup-account-name"
          >
            {t("channelName")}
          </label>
          <Input
            disabled={checking}
            id="wazzup-account-name"
            maxLength={120}
            onChange={(event) => {
              setName(event.target.value);
              setError(null);
            }}
            placeholder={t("namePlaceholder")}
            required
            value={name}
          />
        </div>
        <WazzupKeyField
          describedBy={keyHintId}
          disabled={checking}
          label={t("wazzupApiKey")}
          onChange={(value) => {
            setApiKey(value);
            setError(null);
          }}
          placeholder={t("wazzupApiKeyPlaceholder")}
          value={apiKey}
        />
        <p
          className="flex items-start gap-2 rounded-xl bg-brand-soft px-4 py-3 text-xs leading-5 text-brand-strong"
          id={keyHintId}
        >
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {t("wazzupApiKeyHint")}
        </p>
        {error && (
          <p className="text-sm text-danger" role="alert">
            {t(error)}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
          <Button
            disabled={checking}
            onClick={onBack}
            type="button"
            variant="secondary"
          >
            {t("back")}
          </Button>
          <Button
            disabled={checking || !name.trim() || !apiKey.trim()}
            type="submit"
          >
            {checking && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
            )}
            {t(checking ? "validating" : "validate")}
          </Button>
        </div>
      </form>
    </Card>
  );
}
