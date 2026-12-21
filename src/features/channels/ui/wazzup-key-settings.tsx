import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import { WazzupKeyField } from "./wazzup-key-field";

export function WazzupKeySettings({
  busy,
  error,
  onReplace,
}: {
  busy: boolean;
  error: string | null;
  onReplace: (apiKey: string, onReplaced: () => void) => void;
}) {
  const { t } = useTranslation("channels");
  const [apiKey, setApiKey] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !apiKey.trim()) return;
    onReplace(apiKey.trim(), () => setApiKey(""));
  }

  return (
    <Card className="space-y-5 p-4 sm:p-6">
      <div>
        <p className="mb-2 text-sm font-medium">{t("wazzupApiKeyPreview")}</p>
        <p className="flex min-h-12 items-center rounded-xl border border-line bg-subtle px-4">
          <span className="sr-only">{t("wazzupApiKeySaved")}</span>
          <span aria-hidden="true" className="tracking-widest text-muted">
            ••••••••••
          </span>
        </p>
      </div>
      <form className="space-y-3" onSubmit={submit}>
        <WazzupKeyField
          disabled={busy}
          label={t("wazzupReplaceKey")}
          onChange={setApiKey}
          placeholder={t("wazzupNewKeyPlaceholder")}
          value={apiKey}
        />
        {error && (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        )}
        <Button
          className="max-sm:w-full"
          disabled={busy || !apiKey.trim()}
          type="submit"
          variant="outline"
        >
          {t("wazzupReplaceKey")}
        </Button>
      </form>
    </Card>
  );
}
