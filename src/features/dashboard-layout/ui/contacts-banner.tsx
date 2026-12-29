import { CircleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import { useContactsState } from "../model/use-contacts-state";

export function ContactsBanner() {
  const { t, i18n } = useTranslation("dashboard");
  const { workspaceId, workspaces } = useAuth();
  const { visible, state } = useContactsState();
  if (!visible || state?.level !== "empty") return null;

  const timeZone = workspaces.find(({ id }) => id === workspaceId)?.timezone;
  const since = state.exhaustedAt
    ? new Intl.DateTimeFormat(i18n.resolvedLanguage, {
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
      }).format(new Date(state.exhaustedAt))
    : null;

  return (
    <div
      className="flex flex-wrap items-center gap-3 border-b border-danger/30 bg-danger-soft px-4 py-3 text-sm leading-5 text-ink sm:px-6"
      role="status"
    >
      <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-danger" />
      <p className="min-w-0 flex-1 basis-60">
        {since ? t("contactsEndedSince", { since }) : t("contactsEnded")}{" "}
        {t("contactsEndedDetails")}
      </p>
      <Button
        asChild
        className="bg-action text-action-ink shadow-none hover:bg-action/85"
        size="sm"
      >
        <Link to={ROUTES.BILLING}>{t("topUp")}</Link>
      </Button>
    </div>
  );
}
