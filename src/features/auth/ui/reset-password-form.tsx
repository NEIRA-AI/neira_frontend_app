import axios from "axios";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Link, Navigate, useLocation } from "react-router";

import { ROUTES } from "@/shared/config/routes";

import { confirmPasswordReset } from "../api/auth-api";
import {
  emailCodeSchema,
  emailSchema,
  newPasswordSchema,
} from "../model/auth-forms";
import { usePasswordResetCode } from "../model/use-password-reset-code";
import { AuthButton } from "./auth-button";
import { authLinkClassName } from "./auth-link";
import { AuthAlert } from "./auth-message";
import { AuthScreen } from "./auth-screen";
import { EmailCodeField } from "./email-code-field";
import { PasswordField } from "./password-field";
import { ResendCode } from "./resend-code";

export function ResetPasswordForm() {
  const { t } = useTranslation("auth");
  const location = useLocation();
  const email =
    emailSchema.safeParse(new URLSearchParams(location.search).get("email"))
      .data ?? "";
  const [step, setStep] = useState<"code" | "password" | "done">("code");
  const [code, setCode] = useState<string[]>([]);
  const [codeError, setCodeError] = useState<"required" | "invalid" | null>(
    null,
  );
  const [passwordError, setPasswordError] = useState(false);
  const [repeatError, setRepeatError] = useState(false);
  const [submitError, setSubmitError] = useState<
    "requestFailed" | "tryLater" | null
  >(null);
  const [submitting, setSubmitting] = useState(false);
  const resend = usePasswordResetCode(email);

  if (!email) return <Navigate replace to={ROUTES.FORGOT_PASSWORD} />;

  // The API checks the code together with the new password, on the next step.
  function handleCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailCodeSchema.safeParse(code.join("")).success) {
      setCodeError("required");
      return;
    }
    setCodeError(null);
    setSubmitError(null);
    setStep("password");
  }

  async function handlePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    const password = newPasswordSchema.safeParse(data.get("new_password"));
    const mismatch = data.get("repeat_password") !== data.get("new_password");
    setPasswordError(!password.success);
    setRepeatError(mismatch);
    setSubmitError(null);
    if (!password.success || mismatch) return;

    setSubmitting(true);
    try {
      await confirmPasswordReset({
        email,
        code: code.join(""),
        new_password: password.data,
      });
      setStep("done");
    } catch (error) {
      const status = axios.isAxiosError(error) ? error.response?.status : null;
      if (status && [400, 404, 410, 422].includes(status)) {
        setCode([]);
        setCodeError("invalid");
        setStep("code");
      } else {
        setSubmitError(status === 429 ? "tryLater" : "requestFailed");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "done") {
    return (
      <AuthScreen
        description={t("resetPassword.successDescription")}
        icon={<Check aria-hidden="true" className="size-8" />}
        title={t("resetPassword.successTitle")}
      >
        <AuthButton asChild>
          <Link state={{ email }} to={ROUTES.SIGN_IN}>
            {t("resetPassword.goToSignIn")}
          </Link>
        </AuthButton>
      </AuthScreen>
    );
  }

  if (step === "password") {
    return (
      <AuthScreen
        back={{ onClick: () => setStep("code") }}
        description={t("resetPassword.description")}
        step={3}
        title={t("resetPassword.title")}
      >
        <form
          className="space-y-6 sm:space-y-7"
          key="password"
          noValidate
          onChange={(event) => {
            const target = event.target;
            if (!(target instanceof HTMLInputElement)) return;
            if (target.name === "new_password") setPasswordError(false);
            setRepeatError(false);
          }}
          onSubmit={(event) => void handlePassword(event)}
        >
          <div className="space-y-3">
            <PasswordField
              autoComplete="new-password"
              error={passwordError ? t("validation.passwordRules") : undefined}
              hint={t("common.passwordHint")}
              id="new_password"
              label={t("resetPassword.newPassword")}
            />
            <PasswordField
              autoComplete="new-password"
              error={repeatError ? t("resetPassword.mismatch") : undefined}
              id="repeat_password"
              label={t("resetPassword.repeatPassword")}
            />
          </div>
          {submitError && (
            <AuthAlert>
              {t(
                submitError === "tryLater"
                  ? "common.tryLater"
                  : "resetPassword.requestFailed",
              )}
            </AuthAlert>
          )}
          <AuthButton disabled={submitting} type="submit">
            {submitting ? t("common.submitting") : t("resetPassword.submit")}
          </AuthButton>
        </form>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      back={{ to: ROUTES.FORGOT_PASSWORD, state: { email } }}
      description={
        <Trans
          components={{ b: <span className="text-ink" /> }}
          i18nKey="resetPassword.codeDescription"
          t={t}
          values={{ email }}
        />
      }
      step={2}
      title={t("resetPassword.codeTitle")}
    >
      <form
        className="space-y-6 sm:space-y-7"
        key="code"
        noValidate
        onSubmit={handleCode}
      >
        <EmailCodeField
          autoFocus
          code={code}
          error={codeError && t(`verify.${codeError}`)}
          onChange={(value) => {
            setCode(value);
            setCodeError(null);
          }}
        />
        <AuthButton type="submit">{t("verify.submit")}</AuthButton>
      </form>
      <div className="space-y-2 text-center text-sm leading-[17px]">
        <ResendCode
          cooldown={resend.cooldown}
          disabled={resend.sending}
          error={
            resend.error === "requestFailed" ? "resendFailed" : resend.error
          }
          onResend={() => void resend.sendCode(email)}
        />
        <p>
          <Link
            className={authLinkClassName}
            state={{ email }}
            to={ROUTES.FORGOT_PASSWORD}
          >
            {t("verify.changeEmail")}
          </Link>
        </p>
      </div>
    </AuthScreen>
  );
}
