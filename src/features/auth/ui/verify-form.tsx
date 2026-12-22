import axios from "axios";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";

import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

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
import { AuthInvitationContext } from "./auth-invitation-context";
import { AuthPageHeading } from "./auth-page-heading";
import { EmailCodeField } from "./email-code-field";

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
  const resendDeadline = resendTiming?.deadline;
  const [resendCooldown, setResendCooldown] = useState(() =>
    emailVerificationCooldownRemaining(resendDeadline),
  );
  const hourlyLimitReached = resendCooldown > 0 && resendTiming?.hourlyLimit;
  const [verified, setVerified] = useState(false);
  const [invitationUnavailable, setInvitationUnavailable] = useState(false);

  useEffect(() => {
    if (!resendDeadline) return;
    const interval = window.setInterval(() => {
      const remaining = emailVerificationCooldownRemaining(resendDeadline);
      setResendCooldown(remaining);
      if (remaining === 0) window.clearInterval(interval);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [resendDeadline]);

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
        setResendCooldown(
          emailVerificationCooldownRemaining(cooldown.deadline),
        );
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
      <div className="w-full max-w-md space-y-6">
        <AuthPageHeading
          description={t("verify.successDescription")}
          title={t("verify.successTitle")}
        />
        {invitationUnavailable && (
          <p
            className="rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-ink"
            role="status"
          >
            {t("verify.invitationUnavailable")}
          </p>
        )}
        <Button asChild className="w-full" size="lg">
          <Link
            state={
              invitationUnavailable ? { email } : { email, from, invitation }
            }
            to={ROUTES.SIGN_IN}
          >
            {t("resetPassword.signIn")}
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <AuthPageHeading
        description={t("verify.description")}
        title={t("verify.title")}
      />
      {invitation && <AuthInvitationContext invitation={invitation} />}
      <form
        className="space-y-5"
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
        <Button
          className="w-full"
          disabled={submitting}
          size="lg"
          type="submit"
        >
          {submitting ? t("common.submitting") : t("verify.submit")}
        </Button>
      </form>
      <div className="space-y-3 text-center">
        <p className="text-sm text-muted" role="status">
          {t(
            hourlyLimitReached
              ? "verify.resendHourlyLimit"
              : "verify.codeNotReceived",
          )}
        </p>
        <Button
          className="w-full"
          disabled={resendOnEntry || resending || resendCooldown > 0}
          onClick={() => void resend()}
          size="lg"
          variant="secondary"
        >
          {resendCooldown > 0
            ? t("verify.resendIn", {
                time: `${Math.floor(resendCooldown / 60)}:${String(
                  resendCooldown % 60,
                ).padStart(2, "0")}`,
              })
            : t("verify.resend")}
        </Button>
        {resendError && (
          <p className="text-sm text-danger" role="alert">
            {t(
              resendError === "tryLater"
                ? "common.tryLater"
                : "verify.resendFailed",
            )}
          </p>
        )}
        <Link
          className="inline-block text-sm font-medium text-ink hover:text-brand hover:underline"
          state={{ email, from, invitation }}
          to={ROUTES.SIGN_IN}
        >
          {t("verify.backToSignIn")}
        </Link>
      </div>
    </div>
  );
}
