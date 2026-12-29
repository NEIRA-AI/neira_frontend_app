import axios from "axios";
import { Check } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Trans, useTranslation } from "react-i18next";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";

import { ROUTES } from "@/shared/config/routes";

import { resendEmailVerification } from "../api/auth-api";
import { useAuth } from "../model/auth-context";
import { emailCodeSchema, emailSchema } from "../model/auth-forms";
import {
  authReturnPath,
  invitationAuthDetails,
} from "../model/auth-return-path";
import {
  emailVerificationCooldownRemaining,
  readEmailVerificationCooldown,
  startEmailVerificationCooldown,
} from "../model/email-verification-cooldown";
import { useCooldown } from "../model/use-cooldown";
import { AuthButton } from "./auth-button";
import { AuthInvitationContext } from "./auth-invitation-context";
import { authLinkClassName } from "./auth-link";
import { AuthScreen } from "./auth-screen";
import { EmailCodeField } from "./email-code-field";
import { ResendCode } from "./resend-code";

function verificationEmail(state: unknown) {
  if (typeof state !== "object" || state === null || !("email" in state)) {
    return null;
  }
  const parsed = emailSchema.safeParse(state.email);
  return parsed.success ? parsed.data : null;
}

export function VerifyForm() {
  const { t } = useTranslation("auth");
  const { completeEmailVerification } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const invitation = invitationAuthDetails(state);
  const from = authReturnPath(state);
  const email = verificationEmail(state);
  const resendOnEntry =
    typeof state === "object" && state !== null && state.resendOnEntry === true;
  const handledSignIn = useRef(false);
  const [code, setCode] = useState<string[]>([]);
  const [error, setError] = useState<
    "required" | "invalid" | "requestFailed" | "tryLater" | null
  >(null);
  const [resendError, setResendError] = useState<
    "resendFailed" | "tryLater" | null
  >(null);
  const [submitting, setSubmitting] = useState(false);
  const verificationInFlight = useRef(false);
  const [resending, setResending] = useState(false);
  const resendInFlight = useRef(false);
  const [resendTiming, setResendTiming] = useState(() =>
    email ? readEmailVerificationCooldown(email) : undefined,
  );
  const resendCooldown = useCooldown(resendTiming?.deadline);
  const hourlyLimitReached = resendCooldown > 0 && resendTiming?.hourlyLimit;
  const [verified, setVerified] = useState(false);
  const [invitationUnavailable, setInvitationUnavailable] = useState(false);

  async function submitCode() {
    if (!email || verificationInFlight.current) return;
    const parsedCode = emailCodeSchema.safeParse(code.join(""));
    setError(parsedCode.success ? null : "required");
    if (!parsedCode.success) return;

    verificationInFlight.current = true;
    setSubmitting(true);
    try {
      const result = await completeEmailVerification({
        email,
        code: parsedCode.data,
      });
      if (!result.session) {
        setInvitationUnavailable(result.invitation_status === "unavailable");
        setVerified(true);
      }
    } catch (failure) {
      const status = axios.isAxiosError(failure)
        ? failure.response?.status
        : null;
      setError(
        status === 429
          ? "tryLater"
          : status === 400 || status === 404 || status === 410 || status === 422
            ? "invalid"
            : "requestFailed",
      );
    } finally {
      setSubmitting(false);
      verificationInFlight.current = false;
    }
  }

  const resend = useCallback(async () => {
    if (
      !email ||
      resendInFlight.current ||
      emailVerificationCooldownRemaining(
        readEmailVerificationCooldown(email)?.deadline,
      ) > 0
    ) {
      return;
    }

    resendInFlight.current = true;
    setResending(true);
    setResendError(null);
    try {
      const timing = await resendEmailVerification(email);
      if (timing) {
        const cooldown = startEmailVerificationCooldown(
          email,
          timing.retry_after_seconds,
          timing.hourly_limit,
        );
        setResendTiming(cooldown);
      }
    } catch (failure) {
      setResendError(
        axios.isAxiosError(failure) && failure.response?.status === 429
          ? "tryLater"
          : "resendFailed",
      );
    } finally {
      setResending(false);
      resendInFlight.current = false;
    }
  }, [email]);

  useEffect(() => {
    if (!email || !resendOnEntry || handledSignIn.current) return;
    handledSignIn.current = true;
    toast.info(t("login.emailUnverified"), {
      description: t("verify.checkInbox", { email }),
    });
    // Consume this request so browser reloads or history never resend an email.
    void Promise.resolve(
      navigate(ROUTES.VERIFY, {
        replace: true,
        state: { email, from, invitation },
      }),
    ).then(resend);
  }, [email, from, invitation, navigate, resend, resendOnEntry, t]);

  if (!email) return <Navigate replace to={ROUTES.SIGN_IN} />;

  if (verified) {
    return (
      <AuthScreen
        description={t("verify.successDescription")}
        icon={<Check aria-hidden="true" className="size-8" />}
        title={t("verify.successTitle")}
      >
        {invitationUnavailable && (
          <p
            className="rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-ink"
            role="status"
          >
            {t("verify.invitationUnavailable")}
          </p>
        )}
        <AuthButton asChild>
          <Link
            state={
              invitationUnavailable ? { email } : { email, from, invitation }
            }
            to={ROUTES.SIGN_IN}
          >
            {t("resetPassword.goToSignIn")}
          </Link>
        </AuthButton>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      back={{ to: ROUTES.SIGN_IN, state: { email, from, invitation } }}
      description={
        <Trans
          components={{ b: <span className="text-ink" /> }}
          i18nKey="verify.description"
          t={t}
          values={{ email }}
        />
      }
      title={t(invitation ? "invitation.verifyTitle" : "verify.title")}
    >
      {invitation && <AuthInvitationContext invitation={invitation} />}
      <form
        className="space-y-6 sm:space-y-7"
        noValidate
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          void submitCode();
        }}
      >
        <EmailCodeField
          autoFocus
          code={code}
          error={
            error
              ? t(error === "tryLater" ? "common.tryLater" : `verify.${error}`)
              : null
          }
          onChange={(value) => {
            setCode(value);
            setError(null);
          }}
          readOnly={submitting}
        />
        <AuthButton disabled={submitting} type="submit">
          {submitting
            ? t("common.submitting")
            : t(invitation ? "invitation.verifySubmit" : "verify.activate")}
        </AuthButton>
      </form>
      <div className="space-y-2 text-center text-sm leading-[17px]">
        <ResendCode
          cooldown={resendCooldown}
          disabled={resendOnEntry || resending}
          error={resendError}
          hourlyLimit={hourlyLimitReached}
          onResend={() => void resend()}
        />
        <p>
          <Link
            className={authLinkClassName}
            state={invitation ? { email, from, invitation } : { from }}
            to={invitation ? ROUTES.SIGN_IN : ROUTES.SIGN_UP}
          >
            {t(invitation ? "verify.backToSignIn" : "verify.changeEmail")}
          </Link>
        </p>
      </div>
    </AuthScreen>
  );
}
