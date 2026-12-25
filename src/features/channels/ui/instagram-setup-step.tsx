import { Info, LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { PRIVACY_POLICY_URL } from "@/shared/config/legal";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import { providerDetails } from "../model/channel-presentation";
import { ConnectGuideDrawer } from "./connect-guide-drawer";

const permissions = [
  ["instagram_business_basic", "instagramPermissionBasic"],
  ["instagram_business_manage_messages", "instagramPermissionMessages"],
  ["instagram_business_manage_comments", "instagramPermissionComments"],
] as const;

export function InstagramSetupStep({
  accountName,
  checking,
  error,
  readyToReconnect,
  waitingForConsent,
  onBack,
  onCheck,
}: {
  accountName?: string;
  checking: boolean;
  error: string | null;
  readyToReconnect: boolean;
  waitingForConsent: boolean;
  onBack: () => void;
  onCheck: () => void;
}) {
  const { t } = useTranslation("channels");
  const details = providerDetails("instagram_official");

  return (
    <>
      <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
        <img alt="" className="size-6 object-contain" src={details.icon} />
        {t(details.label)}
      </h1>
      <Card className="mt-4 space-y-5 border-0 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">{t("setupTitle")}</h2>
          <ConnectGuideDrawer
            provider="instagram_official"
            trigger={
              <button
                className="ml-auto inline-flex items-center gap-1.5 text-sm text-brand underline underline-offset-2 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-brand"
                type="button"
              >
                <Info aria-hidden="true" className="size-4" />
                {t("howConnect")}
              </button>
            }
          />
        </div>
        {readyToReconnect ? (
          accountName && <p className="text-sm">{accountName}</p>
        ) : (
          <p className="text-sm text-muted" role="status">
            {t(
              waitingForConsent
                ? "instagramOAuthWaiting"
                : "instagramOAuthPrompt",
            )}
          </p>
        )}
        <div className="rounded-xl bg-brand-soft px-4 py-3 text-sm leading-5 text-brand-strong">
          <h3 className="flex items-start gap-2 font-semibold">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {t("instagramDataTitle")}
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <h4 className="font-semibold">
                {t("instagramPermissionsTitle")}
              </h4>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {permissions.map(([scope, description]) => (
                  <li key={scope}>
                    <code className="break-all text-xs font-semibold">
                      {scope}
                    </code>
                    {" — "}
                    {t(description)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">
                {t("instagramDataPurposeTitle")}
              </h4>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{t("instagramDataPurposeProfile")}</li>
                <li>{t("instagramDataPurposeMessaging")}</li>
                <li>{t("instagramDataPurposeIdentification")}</li>
              </ul>
            </div>
            <p>
              <a
                className="underline underline-offset-2 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand"
                href={PRIVACY_POLICY_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t("instagramDataPrivacy")}
              </a>
            </p>
          </div>
        </div>
        {error && (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        )}
        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
          <Button
            disabled={checking}
            onClick={onBack}
            type="button"
            variant="secondary"
          >
            {t("back")}
          </Button>
          <Button disabled={checking} onClick={onCheck} type="button">
            {checking && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
            )}
            {t(
              checking
                ? "validating"
                : readyToReconnect
                  ? "reconnect"
                  : "validate",
            )}
          </Button>
        </div>
      </Card>
    </>
  );
}
