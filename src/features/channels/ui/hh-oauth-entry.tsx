import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import { useStartHhOAuth } from "../model/use-start-hh-oauth";

export function HhOAuthEntry({
  channelId,
  children,
  busy,
  manual = false,
}: {
  channelId?: string;
  children: ReactNode;
  busy: boolean;
  manual?: boolean;
}) {
  const { t } = useTranslation("channels");
  const [showManual, setShowManual] = useState(manual);
  const { status, starting, signIn, error } = useStartHhOAuth(channelId);

  if (status.isPending) {
    return (
      <p className="text-sm text-muted" role="status">
        {t("hhOAuthChecking")}
      </p>
    );
  }
  if (!status.data?.enabled) {
    return (
      <>
        <div
          className="mb-5 flex flex-wrap items-center gap-2 rounded-xl bg-subtle px-4 py-3 text-sm leading-6 text-muted"
          role="status"
        >
          {t(status.isError ? "hhOAuthStatusError" : "hhOAuthUnavailable")}
          {status.isError && (
            <Button
              disabled={busy || status.isFetching}
              onClick={() => void status.refetch()}
              variant="outline"
              size="sm"
            >
              {t("retry")}
            </Button>
          )}
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="space-y-5">
      {!channelId && (
        <div className="space-y-2">
          <h2 className="text-base font-semibold">{t("hhEmployer")}</h2>
          <p className="max-w-xl text-sm leading-6 text-muted">
            {t("hhOAuthDescription")}
          </p>
        </div>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          disabled={busy || starting}
          onClick={signIn}
          variant={showManual ? "outline" : "primary"}
        >
          {t("hhOAuthSignIn")}
          {starting ? (
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <ArrowUpRight aria-hidden="true" className="size-4" />
          )}
        </Button>
        <Button
          aria-expanded={showManual}
          disabled={busy || starting}
          onClick={() => setShowManual(!showManual)}
          variant="ghost"
        >
          {t(showManual ? "hhOAuthHideManual" : "hhOAuthManual")}
        </Button>
      </div>
      {error && (
        <p className="text-sm text-danger" role="alert">
          {t(error)}
        </p>
      )}
      {showManual ? (
        <div className="border-t border-line pt-5">{children}</div>
      ) : (
        !channelId && (
          <p className="max-w-xl border-t border-line pt-5 text-sm leading-6 text-muted">
            {t("hhMessaging")}
          </p>
        )
      )}
    </div>
  );
}
