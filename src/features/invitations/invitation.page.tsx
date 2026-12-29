import axios from "axios";
import { CircleAlert, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useNavigate, useParams } from "react-router";

import {
  AuthButton,
  AuthLayout,
  invitationSignInState,
  invitationSignUpState,
  useAuth,
  type InvitationAuthDetails,
} from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";

import type { InvitationPreview } from "./api/invitations-api";
import { useAcceptInvitation } from "./model/use-accept-invitation";
import { useDeclineInvitation } from "./model/use-decline-invitation";
import { useInvitation } from "./model/use-invitation";
import {
  InvitationConfirmation,
  InvitationMessage,
} from "./ui/invitation-content";

const invitationTokenPattern = /^[A-Za-z0-9._~-]{20,128}$/;

function invitationAuthDetails(
  token: string,
  invitation: InvitationPreview,
): InvitationAuthDetails {
  return {
    token,
    email: invitation.email,
    workspaceName: invitation.workspace_name,
    inviterName: invitation.inviter_name ?? undefined,
    role: invitation.role,
  };
}

function ResolvedInvitation({
  status,
  showAppAction,
}: {
  status: string;
  showAppAction: boolean;
}) {
  const { t } = useTranslation("invitations");
  const declined = status === "declined";

  return (
    <InvitationMessage
      actions={
        showAppAction ? (
          <AuthButton asChild>
            <Link to={ROUTES.HOME}>{t("toApp")}</Link>
          </AuthButton>
        ) : undefined
      }
      description={t(
        declined ? "declinedDescription" : "unavailableDescription",
      )}
      icon={declined ? X : CircleAlert}
      title={t(declined ? "declinedTitle" : "unavailableTitle")}
      tone={declined ? "action" : "warning"}
    />
  );
}

function InvitationAuthRedirect({
  token,
  invitation,
}: {
  token: string;
  invitation: InvitationPreview;
}) {
  // A new state object on each render would restart the pending navigation.
  const state = useMemo(() => {
    const details = invitationAuthDetails(token, invitation);
    return invitation.recipient_registered
      ? invitationSignInState(details)
      : invitationSignUpState(details);
  }, [invitation, token]);

  return (
    <Navigate
      replace
      state={state}
      to={invitation.recipient_registered ? ROUTES.SIGN_IN : ROUTES.SIGN_UP}
    />
  );
}

function InvitationPage() {
  const { token: routeToken } = useParams<{ token: string }>();
  const token =
    routeToken && invitationTokenPattern.test(routeToken) ? routeToken : null;
  const { t } = useTranslation("invitations");
  const navigate = useNavigate();
  const { status, user, logout, retrySession } = useAuth();
  const [switchingAccount, setSwitchingAccount] = useState(false);
  const invitationQuery = useInvitation(token);
  const accept = useAcceptInvitation(token ?? "");
  const decline = useDeclineInvitation(token ?? "");

  async function switchAccount(details: InvitationAuthDetails) {
    if (switchingAccount) return;
    setSwitchingAccount(true);
    let logoutFailed = false;
    try {
      await logout();
    } catch {
      logoutFailed = true;
    }
    void navigate(ROUTES.SIGN_IN, {
      replace: true,
      state: { ...invitationSignInState(details), logoutFailed },
    });
  }

  async function confirm() {
    try {
      await accept.mutateAsync();
      void navigate(ROUTES.DASHBOARD, { replace: true });
    } catch {
      // Mutation and refreshed invitation state are rendered below.
    }
  }

  async function reject() {
    try {
      await decline.mutateAsync();
    } catch {
      // Mutation and refreshed invitation state are rendered below.
    }
  }

  let content;
  if (!token) {
    content = (
      <InvitationMessage
        description={t("invalidDescription")}
        title={t("invalidTitle")}
      />
    );
  } else if (invitationQuery.isPending) {
    content = (
      <p role="status" className="text-sm text-muted">
        {t("loading")}
      </p>
    );
  } else if (invitationQuery.isError || !invitationQuery.data) {
    const notFound =
      axios.isAxiosError(invitationQuery.error) &&
      invitationQuery.error.response?.status === 404;
    content = (
      <InvitationMessage
        actions={
          notFound ? undefined : (
            <AuthButton onClick={() => void invitationQuery.refetch()}>
              {t("retry")}
            </AuthButton>
          )
        }
        description={t(
          notFound ? "invalidDescription" : "loadErrorDescription",
        )}
        title={t(notFound ? "invalidTitle" : "loadErrorTitle")}
      />
    );
  } else {
    const invitation = invitationQuery.data;
    const details = invitationAuthDetails(token, invitation);

    if (invitation.status !== "pending") {
      content = (
        <ResolvedInvitation
          showAppAction={status === "authenticated"}
          status={invitation.status}
        />
      );
    } else if (status === "loading") {
      content = (
        <p role="status" className="text-sm text-muted">
          {t("loading")}
        </p>
      );
    } else if (status === "error") {
      content = (
        <InvitationMessage
          actions={<AuthButton onClick={retrySession}>{t("retry")}</AuthButton>}
          description={t("sessionErrorDescription")}
          title={t("sessionErrorTitle")}
        />
      );
    } else if (status === "unauthenticated") {
      return <InvitationAuthRedirect invitation={invitation} token={token} />;
    } else if (
      user &&
      user.email.toLowerCase() !== invitation.email.toLowerCase()
    ) {
      content = (
        <InvitationMessage
          actions={
            <AuthButton
              disabled={switchingAccount}
              onClick={() => void switchAccount(details)}
            >
              {switchingAccount ? t("switchingAccount") : t("switchAccount")}
            </AuthButton>
          }
          description={t("emailMismatchDescription", {
            invitedEmail: invitation.email,
            currentEmail: user.email,
          })}
          title={t("emailMismatchTitle")}
        />
      );
    } else if (user) {
      content = (
        <InvitationConfirmation
          accepting={accept.isPending}
          actionError={accept.isError || decline.isError}
          declining={decline.isPending}
          invitation={invitation}
          onAccept={() => void confirm()}
          onDecline={() => void reject()}
        />
      );
    } else {
      content = (
        <InvitationMessage
          actions={<AuthButton onClick={retrySession}>{t("retry")}</AuthButton>}
          description={t("sessionErrorDescription")}
          title={t("sessionErrorTitle")}
        />
      );
    }
  }

  return <AuthLayout>{content}</AuthLayout>;
}

export const Component = InvitationPage;
