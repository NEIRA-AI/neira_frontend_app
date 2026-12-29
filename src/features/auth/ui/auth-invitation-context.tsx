import { useTranslation } from "react-i18next";

import type { InvitationAuthDetails } from "../model/auth-return-path";

const roles = ["admin", "manager", "reader"] as const;

export function AuthInvitationContext({
  invitation,
}: {
  invitation: InvitationAuthDetails;
}) {
  const { t } = useTranslation("auth");
  const role = roles.find((item) => item === invitation.role);
  const details = [
    invitation.inviterName &&
      t("invitation.invitedBy", { name: invitation.inviterName }),
    role && t("invitation.role", { role: t(`invitation.${role}`) }),
  ].filter(Boolean);

  return (
    <div className="flex items-center gap-3 rounded-xl border border-action bg-brand-20 px-3.5 py-3">
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-20 text-sm font-semibold text-brand"
      >
        {Array.from(invitation.workspaceName.trim())[0]?.toLocaleUpperCase()}
      </span>
      <div className="min-w-0 text-[11px] leading-[14px] text-ink-70">
        <p>{t("invitation.workspaceLabel")}</p>
        <p
          className="truncate text-[13px] leading-[18px] font-medium text-ink"
          title={invitation.workspaceName}
        >
          {invitation.workspaceName}
        </p>
        <p className="truncate">{details.join(" · ") || invitation.email}</p>
      </div>
    </div>
  );
}
