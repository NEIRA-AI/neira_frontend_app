import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router";

import { ROUTES } from "@/shared/config/routes";

import { emailSchema } from "../model/auth-forms";
import { usePasswordResetCode } from "../model/use-password-reset-code";
import { AuthButton } from "./auth-button";
import { AuthField } from "./auth-field";
import { authLinkClassName } from "./auth-link";
import { AuthAlert } from "./auth-message";
import { AuthScreen } from "./auth-screen";

function stateEmail(state: unknown): string {
  if (typeof state !== "object" || state === null || !("email" in state))
    return "";
  return typeof state.email === "string" ? state.email : "";
}

export function ForgotPasswordForm() {
  const { t } = useTranslation("auth");
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(() => stateEmail(location.state));
  const [emailError, setEmailError] = useState(false);
  const { error, sendCode, sending } = usePasswordResetCode(email);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedEmail = emailSchema.safeParse(email);
    setEmailError(!parsedEmail.success);
    if (!parsedEmail.success) return;
    if (await sendCode(parsedEmail.data)) {
      void navigate(
        `${ROUTES.RESET_PASSWORD}?email=${encodeURIComponent(parsedEmail.data)}`,
        { state: location.state },
      );
    }
  }

  return (
    <AuthScreen
      back={{ to: ROUTES.SIGN_IN, state: location.state }}
      description={t("forgotPassword.description")}
      step={1}
      title={t("forgotPassword.title")}
    >
      <form
        className="space-y-6 sm:space-y-7"
        noValidate
        onSubmit={(event) => void handleSubmit(event)}
      >
        <AuthField
          autoComplete="email"
          autoFocus
          error={emailError ? t("validation.emailInvalid") : undefined}
          id="email"
          label={t("common.email")}
          onChange={(event) => {
            setEmail(event.target.value);
            setEmailError(false);
          }}
          required
          type="email"
          value={email}
        />
        {error && <AuthAlert>{t(`common.${error}`)}</AuthAlert>}
        <AuthButton disabled={sending} type="submit">
          {sending ? t("common.submitting") : t("forgotPassword.submit")}
        </AuthButton>
      </form>
      <p className="text-center text-sm leading-[17px] text-ink-70">
        {t("forgotPassword.remembered")}{" "}
        <Link
          className={authLinkClassName}
          state={location.state}
          to={ROUTES.SIGN_IN}
        >
          {t("resetPassword.signIn")}
        </Link>
      </p>
    </AuthScreen>
  );
}
