import { Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import { useAdminConsoleAccess } from "../model/use-admin-console-access";

export function AdminConsoleAccessPanel({
  children,
  description,
}: {
  children: ReactNode;
  description?: string;
}) {
  const { t } = useTranslation("adminConsole");

  return (
    <div className="grid flex-1 place-items-center px-4 py-8 sm:px-8 sm:pb-20">
      <Card className="w-full max-w-[27rem] overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-line bg-subtle/60 px-6 py-5 sm:px-8 sm:py-6">
          <div className="min-w-0 space-y-2">
            <h1 className="text-xl leading-tight font-semibold tracking-tight sm:text-2xl">
              {t("title")}
            </h1>
            {description && (
              <p className="text-sm leading-5 text-muted">{description}</p>
            )}
          </div>
          <LockKeyhole
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-muted"
          />
        </div>
        <div className="px-6 py-6 sm:px-8 sm:py-7">{children}</div>
      </Card>
    </div>
  );
}

export function AdminConsoleAccess({
  userId,
  children,
}: {
  userId: string;
  children: (lock: () => void) => ReactNode;
}) {
  const { t } = useTranslation("adminConsole");
  const access = useAdminConsoleAccess(userId);
  if (access.unlocked) return children(access.lock);

  const canEnterPassword =
    !access.denied && !access.checking && !access.accessError;
  return (
    <AdminConsoleAccessPanel
      description={canEnterPassword ? t("lockedDescription") : undefined}
    >
      <AdminConsoleUnlockForm access={access} />
    </AdminConsoleAccessPanel>
  );
}

function AdminConsoleUnlockForm({
  access,
}: {
  access: ReturnType<typeof useAdminConsoleAccess>;
}) {
  const { t } = useTranslation("adminConsole");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const passwordId = useId();
  const errorId = `${passwordId}-error`;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password || access.busy) return;
    void access.unlock(password);
    setPassword("");
    setPasswordVisible(false);
  }

  if (access.denied) {
    return <p className="text-sm leading-6 text-muted">{t("denied")}</p>;
  }
  if (access.checking) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted" role="status">
        <LoaderCircle
          aria-hidden="true"
          className="size-4 motion-safe:animate-spin"
        />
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
        <Button
          className="w-full"
          onClick={access.retry}
          size="lg"
          variant="outline"
        >
          {t("retry")}
        </Button>
      </div>
    );
  }
  return (
    <form aria-busy={access.busy} className="space-y-5" onSubmit={submit}>
      <div className="space-y-2">
        <label className="block text-sm font-medium" htmlFor={passwordId}>
          {t("password")}
        </label>
        <div className="relative">
          <Input
            aria-describedby={access.unlockError ? errorId : undefined}
            aria-invalid={access.unlockError === "incorrectPassword"}
            autoCapitalize="none"
            autoComplete="current-password"
            className="pr-14 text-base"
            disabled={access.busy}
            id={passwordId}
            name="current_password"
            onChange={(event) => setPassword(event.currentTarget.value)}
            required
            spellCheck={false}
            type={passwordVisible ? "text" : "password"}
            value={password}
          />
          <Button
            aria-controls={passwordId}
            aria-label={t(passwordVisible ? "hidePassword" : "showPassword")}
            className="absolute inset-y-0.5 right-0.5 min-h-0 w-11 rounded-[10px] px-0 text-muted hover:text-ink focus-visible:outline-offset-[-2px]"
            disabled={access.busy}
            onClick={() => setPasswordVisible((visible) => !visible)}
            size="sm"
            variant="ghost"
          >
            {passwordVisible ? (
              <EyeOff aria-hidden="true" className="size-5" />
            ) : (
              <Eye aria-hidden="true" className="size-5" />
            )}
          </Button>
        </div>
        {access.unlockError && (
          <p className="text-sm text-danger" id={errorId} role="alert">
            {t(access.unlockError)}
          </p>
        )}
      </div>
      <Button
        className="w-full shadow-none"
        disabled={!password || access.busy}
        size="lg"
        type="submit"
      >
        {access.busy && (
          <LoaderCircle
            aria-hidden="true"
            className="size-4 motion-safe:animate-spin"
          />
        )}
        {t(access.busy ? "verifying" : "continue")}
      </Button>
    </form>
  );
}
