import { Info, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { AuthAlert, AuthButton, AuthScreen } from "@/features/auth";
import { BotIllustration } from "@/shared/ui/bot-illustration";

import type { InvitationPreview } from "../api/invitations-api";

export function InvitationMessage({
  title,
  description,
  icon = Info,
  tone,
  actions,
}: {
  title: string;
  description: string;
  icon?: LucideIcon;
  tone?: "action" | "warning";
  actions?: ReactNode;
}) {
  return (
    <AuthScreen
      description={description}
      illustration={<BotIllustration icon={icon} tone={tone} />}
      title={title}
    >
      {actions}
    </AuthScreen>
  );
}

export function InvitationConfirmation({
  invitation,
  onAccept,
  onDecline,
  accepting,
  declining,
  actionError,
}: {
  invitation: InvitationPreview;
  onAccept: () => void;
  onDecline: () => void;
  accepting: boolean;
  declining: boolean;
  actionError: boolean;
}) {
  const { t } = useTranslation("invitations");
  const roleKey =
    invitation.role === "admin"
      ? "roles.admin"
      : invitation.role === "manager"
        ? "roles.manager"
        : invitation.role === "reader"
          ? "roles.reader"
          : "roles.member";
  const busy = accepting || declining;

  return (
    <AuthScreen
      centered
      description={
        invitation.inviter_name
          ? t("invitedBy", { name: invitation.inviter_name })
          : t("description", { workspace: invitation.workspace_name })
      }
      title={t("title")}
    >
      <div className="flex flex-col items-center rounded-2xl bg-ink-5 px-4 py-5 text-center">
        <span
          aria-hidden="true"
          className="flex size-14 items-center justify-center rounded-2xl bg-brand-20 text-lg font-semibold text-brand"
        >
          {Array.from(invitation.workspace_name.trim())[0]?.toLocaleUpperCase()}
        </span>
        <p className="mt-3 max-w-full text-base leading-[19px] font-semibold break-words">
          {invitation.workspace_name}
        </p>
        <p className="mt-2.5 text-[13px] leading-4 text-ink-70">
          {t("role", { role: t(roleKey) })} ·{" "}
          {t("membersCount", { count: invitation.members_count })}
        </p>
      </div>
      {actionError && <AuthAlert>{t("actionError")}</AuthAlert>}
      <div className="grid grid-cols-2 gap-3">
        <AuthButton
          className="border border-ink bg-transparent text-ink hover:bg-ink-5 active:bg-ink-10"
          disabled={busy}
          onClick={onDecline}
        >
          {declining ? t("declining") : t("decline")}
        </AuthButton>
        <AuthButton disabled={busy} onClick={onAccept}>
          {accepting ? t("confirming") : t("confirm")}
        </AuthButton>
      </div>
    </AuthScreen>
  );
}
