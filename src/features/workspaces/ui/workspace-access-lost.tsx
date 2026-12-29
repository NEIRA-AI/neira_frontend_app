import { CircleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import { AuthButton, AuthLayout, AuthScreen, useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { BotIllustration } from "@/shared/ui/bot-illustration";

/** Shown when the open workspace disappears during an active session. */
export function WorkspaceAccessLost({ name }: { name: string }) {
  const { t } = useTranslation("workspaces");
  const { workspaces, workspaceId, dismissLostWorkspace } = useAuth();
  const navigate = useNavigate();
  const next = workspaces.find(({ id }) => id === workspaceId);

  return (
    <AuthLayout>
      <AuthScreen
        description={t("accessLostDescription")}
        illustration={<BotIllustration icon={CircleAlert} />}
        title={t("accessLostTitle", { name })}
      >
        <AuthButton
          onClick={() => {
            void navigate(ROUTES.DASHBOARD, { replace: true });
            dismissLostWorkspace();
          }}
        >
          {next ? t("goToWorkspace", { name: next.name }) : t("continue")}
        </AuthButton>
      </AuthScreen>
    </AuthLayout>
  );
}
