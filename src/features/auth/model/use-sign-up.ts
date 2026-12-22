import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { ROUTES } from "@/shared/config/routes";
import { browserTimezone } from "@/shared/lib/browser-timezone";

import { authErrorKey } from "./auth-error";
import type { InvitationAuthDetails } from "./auth-return-path";
import {
  fieldErrors,
  registerSchema,
  type AuthFieldErrors,
} from "./auth-forms";
import { useAuth } from "./auth-context";
import { startEmailVerificationCooldown } from "./email-verification-cooldown";
import {
  clearRegistrationAttribution,
  readRegistrationAttribution,
} from "./registration-attribution";

/** The form has no name field; the user can change this name in the profile. */
function initialName(email: string) {
  const [name = ""] = email.split("@");
  return (name.length < 2 ? email : name).slice(0, 120);
}

export function useSignUp(invitation?: InvitationAuthDetails | null) {
  const { t } = useTranslation("auth");
  const { register } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<AuthFieldErrors>({});
  const [submitError, setSubmitError] = useState<ReturnType<
    typeof authErrorKey
  > | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const result = registerSchema.safeParse({
      email: data.get("email"),
      telegram: data.get("telegram"),
      password: data.get("password"),
      accepted_terms: data.has("accept_oferta"),
      accepted_privacy: data.has("accept_privacy"),
    });

    setSubmitError(null);
    if (!result.success) {
      const nextErrors = fieldErrors(result.error);
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      const fieldName =
        firstField === "accepted_terms"
          ? "accept_oferta"
          : firstField === "accepted_privacy"
            ? "accept_privacy"
            : firstField;
      (form.elements.namedItem(fieldName ?? "") as HTMLElement | null)?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const attribution = readRegistrationAttribution();
      const email = await register({
        ...result.data,
        name: initialName(result.data.email),
        timezone: browserTimezone(),
        ...(invitation ? { invitation_token: invitation.token } : {}),
        ...(attribution ? { attribution } : {}),
      });
      clearRegistrationAttribution();
      startEmailVerificationCooldown(email);
      toast.success(t("verify.sentTo", { email }), {
        duration: 3000,
        classNames: { icon: "text-success" },
      });
      void navigate(ROUTES.VERIFY, { state: { email, invitation } });
    } catch (error) {
      setSubmitError(authErrorKey(error, "register"));
    } finally {
      setSubmitting(false);
    }
  }

  function clearFieldError(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name;
    const field =
      name === "accept_oferta"
        ? "accepted_terms"
        : name === "accept_privacy"
          ? "accepted_privacy"
          : name;
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: "" }));
    }
  }

  return { clearFieldError, errors, handleSubmit, submitError, submitting };
}
