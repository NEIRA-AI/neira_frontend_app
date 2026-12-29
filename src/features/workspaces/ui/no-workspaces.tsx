import { Check, Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import {
  AuthAlert,
  AuthButton,
  AuthField,
  authLinkClassName,
  AuthScreen,
} from "@/features/auth";
import {
  useAcceptInvitation,
  useDeclineInvitation,
  type IncomingInvitation,
} from "@/features/invitations";
import { cn } from "@/shared/lib/cn";
import { BotIllustration } from "@/shared/ui/bot-illustration";

import { normalizedWorkspaceName } from "../model/workspace-name";

const roles = ["admin", "manager", "reader"] as const;

function InvitationCard({
  invitation,
  onAccepted,
}: {
  invitation: IncomingInvitation;
  onAccepted: () => void;
}) {
  const { t } = useTranslation("workspaces");
  const accept = useAcceptInvitation(invitation.token);
  const decline = useDeclineInvitation(invitation.token);
  const busy = accept.isPending || decline.isPending;
  const role = roles.find((item) => item === invitation.role);
  const details = [
    invitation.inviter_name &&
      t("invitedBy", { name: invitation.inviter_name }),
    role && t(`roles.${role}`),
  ].filter(Boolean);
  const actionClassName =
    "flex size-[30px] shrink-0 cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50";

  return (
    <li className="rounded-xl bg-ink-5 px-3 py-2.5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-20 text-sm font-semibold text-brand"
        >
          {Array.from(invitation.workspace_name.trim())[0]?.toLocaleUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p
            className="truncate text-[13px] leading-4 font-medium"
            title={invitation.workspace_name}
          >
            {invitation.workspace_name}
          </p>
          <p className="truncate text-[11px] leading-4 text-ink-70">
            {details.join(" · ")}
          </p>
        </div>
        <button
          aria-label={t("declineInvitation", {
            name: invitation.workspace_name,
          })}
          className={cn(actionClassName, "bg-ink-5 hover:bg-ink-10")}
          disabled={busy}
          onClick={() => decline.mutate()}
          type="button"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
        <button
          aria-label={t("acceptInvitation", {
            name: invitation.workspace_name,
          })}
          className={cn(
            actionClassName,
            "bg-action text-action-ink hover:bg-action/85",
          )}
          disabled={busy}
          onClick={() => accept.mutate(undefined, { onSuccess: onAccepted })}
          type="button"
        >
          <Check aria-hidden="true" className="size-4" />
        </button>
      </div>
      {(accept.isError || decline.isError) && (
        <p className="mt-2 text-xs text-danger" role="alert">
          {t("actionError")}
        </p>
      )}
    </li>
  );
}

export function NoWorkspaces({
  invitations,
  deletedWorkspaceName,
  creating,
  createError,
  signingOut,
  onAccepted,
  onCreate,
  onSignOut,
}: {
  invitations: IncomingInvitation[];
  deletedWorkspaceName: string | null;
  creating: boolean;
  createError: boolean;
  signingOut: boolean;
  onAccepted: () => void;
  onCreate: (name: string) => void;
  onSignOut: () => void;
}) {
  const { t } = useTranslation("workspaces");
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState("");
  const [invalidName, setInvalidName] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (creating) return;
    const normalizedName = normalizedWorkspaceName(name);
    setInvalidName(!normalizedName);
    if (normalizedName) onCreate(normalizedName);
  }

  return (
    <AuthScreen
      description={
        <>
          {deletedWorkspaceName && (
            <>{t("workspaceDeleted", { name: deletedWorkspaceName })} </>
          )}
          {t(
            invitations.length
              ? "noWorkspacesWithInvitations"
              : "noWorkspacesDescription",
          )}
        </>
      }
      illustration={<BotIllustration icon={Plus} />}
      title={t("noWorkspacesTitle")}
    >
      {invitations.length > 0 && (
        <section>
          <h2 className="mb-2 text-[11px] leading-[14px] text-ink-70">
            {t("invitationsCount", { count: invitations.length })}
          </h2>
          <ul className="space-y-2">
            {invitations.map((invitation) => (
              <InvitationCard
                invitation={invitation}
                key={invitation.token}
                onAccepted={onAccepted}
              />
            ))}
          </ul>
        </section>
      )}
      {naming ? (
        <form className="space-y-3" noValidate onSubmit={submit}>
          <AuthField
            autoFocus
            error={invalidName ? t("nameRequired") : undefined}
            id="workspace-name"
            label={t("name")}
            maxLength={120}
            onChange={(event) => {
              setName(event.target.value);
              setInvalidName(false);
            }}
            value={name}
          />
          {createError && <AuthAlert>{t("actionError")}</AuthAlert>}
          <AuthButton disabled={creating} type="submit">
            {t("create")}
          </AuthButton>
        </form>
      ) : (
        <AuthButton onClick={() => setNaming(true)}>
          <Plus aria-hidden="true" className="size-4" />
          {t("create")}
        </AuthButton>
      )}
      <button
        className={cn(authLinkClassName, "self-center text-[13px] leading-4")}
        disabled={signingOut}
        onClick={onSignOut}
        type="button"
      >
        {t("signOut")}
      </button>
    </AuthScreen>
  );
}
