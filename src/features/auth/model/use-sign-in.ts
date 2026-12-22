import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";

import { ROUTES } from "@/shared/config/routes";

import { authErrorKey } from "./auth-error";
import { fieldErrors, loginSchema, type AuthFieldErrors } from "./auth-forms";
import { useAuth } from "./auth-context";
import { authReturnPath, invitationAuthDetails } from "./auth-return-path";

export function useSignIn() {
  const { login, completeTwoFactorLogin } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [submitError, setSubmitError] = useState<ReturnType<
    typeof authErrorKey
  > | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [challengeToken, setChallengeToken] = useState<string | null>(null);
  const [verificationError, setVerificationError] = useState<
    | "totpRequired"
    | "backupRequired"
    | "invalid"
    | "requestFailed"
    | "tryLater"
    | null
  >(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const result = loginSchema.safeParse({
      email: data.get("email"),
      password: data.get("password"),
    });

    setSubmitError(null);
    if (!result.success) {
      const nextErrors = fieldErrors(result.error);
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      (
        form.elements.namedItem(firstField ?? "") as HTMLElement | null
      )?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await login(result.data);
      if (response.twoFactorRequired) {
        setChallengeToken(response.challengeToken);
      }
    } catch (error) {
      if (!form.isConnected) return;
      const errorKey = authErrorKey(error, "login");
      if (errorKey === "login.emailUnverified") {
        void navigate(ROUTES.VERIFY, {
          state: {
            email: result.data.email,
            from: authReturnPath(state),
            invitation: invitationAuthDetails(state),
            resendOnEntry: true,
          },
        });
      } else {
        setSubmitError(errorKey);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function verifyCode(
    event: FormEvent<HTMLFormElement>,
    isBackupCodeMode: boolean,
  ) {
    event.preventDefault();
    if (submitting || !challengeToken) return;
    const value = new FormData(event.currentTarget).get("code");
    const code = typeof value === "string" ? value.trim() : "";
    if (isBackupCodeMode ? !code : !/^[0-9]{6}$/.test(code)) {
      setVerificationError(
        isBackupCodeMode ? "backupRequired" : "totpRequired",
      );
      return;
    }

    setSubmitting(true);
    setVerificationError(null);
    try {
      await completeTwoFactorLogin({ challenge_token: challengeToken, code });
    } catch (error) {
      const key = authErrorKey(error, "login");
      setVerificationError(
        key === "common.tryLater"
          ? "tryLater"
          : key === "login.invalidCredentials"
            ? "invalid"
            : "requestFailed",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetChallenge() {
    setChallengeToken(null);
    setVerificationError(null);
    setSubmitError(null);
  }

  function clearFieldError(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name;
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  }

  return {
    clearFieldError,
    challengeToken,
    errors,
    handleSubmit,
    resetChallenge,
    submitError,
    submitting,
    verificationError,
    setVerificationError,
    verifyCode,
  };
}
