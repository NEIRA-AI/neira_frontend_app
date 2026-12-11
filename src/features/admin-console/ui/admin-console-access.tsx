import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { useAdminConsoleAccess } from "../model/use-admin-console-access";

export function AdminConsoleAccess({ userId }: { userId: string }) {
  const { t } = useTranslation("adminConsole");
  const access = useAdminConsoleAccess(userId);
  const [password, setPassword] = useState("");
  const passwordId = useId();
  const errorId = useId();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password || access.busy) return;
    void access.unlock(password);
    setPassword("");
  }

  if (access.denied) {
    return <p className="text-sm leading-6 text-muted">{t("denied")}</p>;
  }
  if (access.checking) {
    return (
      <p className="text-sm text-muted" role="status">
        {t("checking")}
      </p>
    );
  }
  if (access.accessError) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-danger" role="alert">
          {t("accessError")}
        </p>
        <Button onClick={access.retry} variant="outline">
          {t("retry")}
        </Button>
      </div>
    );
  }
  if (access.unlocked) {
    return (
      <p className="text-sm text-muted" role="status">
        {t("unlocked")}
      </p>
    );
  }

  return (
    <form aria-busy={access.busy} className="space-y-4" onSubmit={submit}>
      <p className="text-sm leading-6 text-muted">{t("lockedDescription")}</p>
      <div className="space-y-2">
        <label className="block text-sm font-medium" htmlFor={passwordId}>
          {t("password")}
        </label>
        <Input
          aria-describedby={access.unlockError ? errorId : undefined}
          aria-invalid={access.unlockError === "incorrectPassword"}
          autoComplete="current-password"
          disabled={access.busy}
          id={passwordId}
          name="current_password"
          onChange={(event) => setPassword(event.currentTarget.value)}
          required
          type="password"
          value={password}
        />
        {access.unlockError && (
          <p className="text-sm text-danger" id={errorId} role="alert">
            {t(access.unlockError)}
          </p>
        )}
      </div>
      <Button disabled={!password || access.busy} type="submit">
        {t(access.busy ? "verifying" : "continue")}
      </Button>
    </form>
  );
}
