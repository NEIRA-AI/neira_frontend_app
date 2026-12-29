import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Link, useLocation } from "react-router";

import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";

import { validationKey } from "../model/auth-forms";
import { invitationAuthDetails } from "../model/auth-return-path";
import { useSignIn } from "../model/use-sign-in";
import { isSessionRecoveryRequired } from "../model/session-recovery";
import { AuthButton } from "./auth-button";
import { AuthField } from "./auth-field";
import { AuthInvitationContext } from "./auth-invitation-context";
import { authLinkClassName } from "./auth-link";
import { AuthAlert, AuthFieldError } from "./auth-message";
import { AuthScreen } from "./auth-screen";
import { PasswordField } from "./password-field";
import { VerificationCodeInput } from "./verification-code-input";

export function SignInForm({ logoutFailed }: { logoutFailed: boolean }) {
  const { t } = useTranslation("auth");
  const location = useLocation();
  const invitation = invitationAuthDetails(location.state);
  const stateEmail =
    typeof location.state === "object" &&
    location.state !== null &&
    "email" in location.state &&
    typeof location.state.email === "string"
      ? location.state.email
      : "";
  const [email, setEmail] = useState(invitation?.email ?? stateEmail);
  const [isBackupCodeMode, setIsBackupCodeMode] = useState(false);
  const [totpCode, setTotpCode] = useState<string[]>([]);
  const {
    challengeToken,
    clearFieldError,
    errors,
    handleSubmit,
    resetChallenge,
    setVerificationError,
    submitError,
    submitting,
    verificationError,
    verifyCode,
  } = useSignIn();

  function leaveChallenge() {
    setIsBackupCodeMode(false);
    setTotpCode([]);
    resetChallenge();
  }

  if (challengeToken) {
    const codeId = "two-factor-code";
    const codeError = verificationError
      ? t(`twoFactor.${verificationError}`)
      : undefined;

    return (
      <AuthScreen
        back={{ onClick: leaveChallenge }}
        description={t(
          isBackupCodeMode
            ? "twoFactor.backupDescription"
            : "twoFactor.description",
        )}
        title={t("twoFactor.title")}
      >
        {invitation && <AuthInvitationContext invitation={invitation} />}
        <form
          className="space-y-5"
          noValidate
          onSubmit={(event) => void verifyCode(event, isBackupCodeMode)}
        >
          {isBackupCodeMode ? (
            <AuthField
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              autoFocus
              error={codeError}
              id={codeId}
              label={t("twoFactor.backupCodeLabel")}
              maxLength={64}
              name="code"
              onChange={() => setVerificationError(null)}
              readOnly={submitting}
              required
            />
          ) : (
            <div className="space-y-2">
              <VerificationCodeInput
                appearance="filled"
                autoFocus
                id={codeId}
                invalid={Boolean(codeError)}
                label={t("twoFactor.codeLabel")}
                onChange={(code) => {
                  setTotpCode(code);
                  setVerificationError(null);
                }}
                readOnly={submitting}
                value={totpCode}
              />
              {codeError && (
                <AuthFieldError id={`${codeId}-error`}>
                  {codeError}
                </AuthFieldError>
              )}
            </div>
          )}
          <div className="text-center">
            <button
              className="text-sm font-medium text-muted underline underline-offset-4 hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand"
              disabled={submitting}
              onClick={() => {
                setIsBackupCodeMode(!isBackupCodeMode);
                setTotpCode([]);
                setVerificationError(null);
              }}
              type="button"
            >
              {t(
                isBackupCodeMode
                  ? "twoFactor.useAuthenticatorCode"
                  : "twoFactor.useBackupCode",
              )}
            </button>
          </div>
          <AuthButton disabled={submitting} type="submit">
            {submitting ? t("common.submitting") : t("twoFactor.submit")}
          </AuthButton>
          <button
            className="w-full text-sm font-medium text-muted hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand"
            disabled={submitting}
            onClick={leaveChallenge}
            type="button"
          >
            {t("twoFactor.startAgain")}
          </button>
        </form>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      description={
        invitation ? t("invitation.signInDescription") : t("login.description")
      }
      title={t(invitation ? "invitation.signInTitle" : "login.title")}
    >
      {invitation && <AuthInvitationContext invitation={invitation} />}

      {isSessionRecoveryRequired() && (
        <p
          className="rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-ink"
          role="status"
        >
          {t("login.sessionChanged")}
        </p>
      )}

      {logoutFailed && <AuthAlert>{t("common.logoutFailed")}</AuthAlert>}
      {submitError && <AuthAlert>{t(submitError)}</AuthAlert>}

      <form
        className="space-y-6 sm:space-y-7"
        noValidate
        onChange={clearFieldError}
        onSubmit={(event) => void handleSubmit(event)}
      >
        <div className="space-y-3">
          <AuthField
            autoComplete="email"
            error={errors.email ? t(validationKey(errors.email)) : undefined}
            id="email"
            label={t("common.email")}
            onChange={(event) => setEmail(event.target.value)}
            readOnly={Boolean(invitation)}
            required
            type="email"
            value={email}
          />
          <PasswordField
            autoComplete="current-password"
            error={
              errors.password ? t(validationKey(errors.password)) : undefined
            }
            id="password"
            invalid={submitError === "login.invalidCredentials"}
            label={t("common.password")}
          />
          <p
            className={cn(
              "text-[13px] leading-4",
              invitation ? "text-center" : "text-right",
            )}
          >
            <Link
              className={authLinkClassName}
              state={{ email }}
              to={ROUTES.FORGOT_PASSWORD}
            >
              {t("login.forgotPassword")}
            </Link>
          </p>
        </div>
        <AuthButton disabled={submitting} type="submit">
          {submitting ? t("common.submitting") : t("login.submit")}
        </AuthButton>
      </form>
      {!invitation && (
        <p className="text-center text-sm leading-[17px] text-ink-70">
          {t("login.noAccount")}{" "}
          <Link
            className={authLinkClassName}
            state={location.state}
            to={ROUTES.SIGN_UP}
          >
            {t("login.signUp")}
          </Link>
        </p>
      )}
    </AuthScreen>
  );
}
