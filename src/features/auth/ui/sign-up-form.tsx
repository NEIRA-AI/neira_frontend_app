import { Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";

import { ROUTES } from "@/shared/config/routes";

import { validationKey } from "../model/auth-forms";
import {
  invitationAuthDetails,
  invitationSignInState,
} from "../model/auth-return-path";
import { useSignUp } from "../model/use-sign-up";
import { AuthButton } from "./auth-button";
import { AuthField } from "./auth-field";
import { AuthInvitationContext } from "./auth-invitation-context";
import { authLinkClassName } from "./auth-link";
import { AuthAlert } from "./auth-message";
import { AuthScreen } from "./auth-screen";
import { ConsentCheckbox } from "./consent-checkbox";
import { PasswordField } from "./password-field";

const termsUrl = "https://neira.sale/oferta";
const privacyUrl = "https://neira.sale/privacy";
const consentUrl = "/agreement-on-processing-personal-data-neira-sale.docx";

const documentLinkClassName =
  "text-brand underline-offset-2 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-brand";

export function SignUpForm() {
  const { t } = useTranslation("auth");
  const location = useLocation();
  const invitation = invitationAuthDetails(location.state);
  const { clearFieldError, errors, handleSubmit, submitError, submitting } =
    useSignUp(invitation);

  const signInState = invitation
    ? invitationSignInState(invitation)
    : location.state;
  const emailTaken = submitError === "register.emailTaken";

  return (
    <AuthScreen
      back={{ to: ROUTES.SIGN_IN, state: signInState }}
      description={
        invitation
          ? t("invitation.signUpDescription", {
              workspace: invitation.workspaceName,
            })
          : t("register.description")
      }
      title={t("register.title")}
    >
      {invitation && <AuthInvitationContext invitation={invitation} />}

      <form
        className="space-y-6 sm:space-y-7"
        noValidate
        onChange={clearFieldError}
        onSubmit={handleSubmit}
      >
        <div className="space-y-3">
          <AuthField
            autoComplete="email"
            defaultValue={invitation?.email}
            error={
              errors.email
                ? t(validationKey(errors.email))
                : emailTaken
                  ? t("register.emailTaken")
                  : undefined
            }
            id="email"
            label={t("common.email")}
            readOnly={Boolean(invitation)}
            required
            type="email"
          />
          <PasswordField
            autoComplete="new-password"
            error={
              errors.password ? t(validationKey(errors.password)) : undefined
            }
            hint={t("common.passwordHint")}
            id="password"
            label={t("common.password")}
          />
          <hr className="border-line" />
          <AuthField
            autoComplete="off"
            error={
              errors.telegram ? t(validationKey(errors.telegram)) : undefined
            }
            id="telegram"
            label={t("register.telegram")}
            leading={
              <span className="flex size-5 items-center justify-center rounded-full bg-ink-50 text-surface">
                <Send className="size-2.5 fill-current" />
              </span>
            }
            type="text"
          />
        </div>

        <div className="space-y-3">
          <ConsentCheckbox
            name="accept_oferta"
            invalid={Boolean(errors.accepted_terms)}
          >
            <label className="cursor-pointer" htmlFor="accept_oferta">
              {t("register.acceptOfertaPrefix")}{" "}
            </label>
            <a
              className={documentLinkClassName}
              href={termsUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("register.termsOfUseLink")}
            </a>
          </ConsentCheckbox>
          <ConsentCheckbox
            name="accept_privacy"
            invalid={Boolean(errors.accepted_privacy)}
          >
            <label className="cursor-pointer" htmlFor="accept_privacy">
              {t("register.acceptPrivacyPrefix")}{" "}
            </label>
            <a
              className={documentLinkClassName}
              href={consentUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("register.personalDataConsentLink")}
            </a>{" "}
            {t("register.privacyConnector")}{" "}
            <a
              className={documentLinkClassName}
              href={privacyUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("register.privacyPolicyLink")}
            </a>
          </ConsentCheckbox>
          {(errors.accepted_terms || errors.accepted_privacy) && (
            <p className="text-sm text-danger" role="alert">
              {t("validation.consentRequired")}
            </p>
          )}
        </div>

        {submitError && !emailTaken && <AuthAlert>{t(submitError)}</AuthAlert>}
        <AuthButton disabled={submitting} type="submit">
          {submitting ? t("common.submitting") : t("register.submit")}
        </AuthButton>
      </form>
      <p className="text-center text-sm leading-[17px] text-ink-70">
        {t("register.haveAccount")}{" "}
        <Link
          className={authLinkClassName}
          state={signInState}
          to={ROUTES.SIGN_IN}
        >
          {t("register.signIn")}
        </Link>
      </p>
    </AuthScreen>
  );
}
