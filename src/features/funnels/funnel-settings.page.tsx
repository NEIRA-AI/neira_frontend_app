import { ArrowLeft, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";

import { useAuth } from "@/features/auth";
import {
  ROUTES,
  funnelBoardPath,
  funnelSettingsPath,
  isFunnelStatusSection,
} from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import { useListFunnels } from "./model/use-list-funnels";
import { FunnelSettingsEditor } from "./ui/funnel-settings-editor";

function FunnelSettingsPage() {
  const { t } = useTranslation("funnels");
  const { user, workspaceId, workspaces } = useAuth();
  const {
    funnelId,
    statusId,
    statusSection = "general",
  } = useParams<"funnelId" | "statusId" | "statusSection">();
  const workspace = workspaces.find(({ id }) => id === workspaceId);
  const funnels = useListFunnels(workspaceId ?? "");
  const funnel = funnels.data?.find(
    ({ id, workspace_id }) => id === funnelId && workspace_id === workspaceId,
  );
  const status = statusId
    ? funnel?.statuses.find(({ id }) => id === statusId)
    : funnel?.statuses[0];

  if (
    workspace?.role === "owner" &&
    funnel &&
    status &&
    isFunnelStatusSection(statusSection)
  ) {
    return (
      <FunnelSettingsEditor
        canConfigureAmoCrm={!user?.impersonation}
        funnel={funnel}
        key={`${workspace.id}:${funnel.id}`}
        section={statusSection}
        status={status}
        workspaceId={workspace.id}
        workspaceTimezone={workspace.timezone}
      />
    );
  }

  return (
    <div className="min-w-0 bg-page text-ink">
      <header className="border-b border-line px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-20 items-center gap-3 py-4">
          <Button asChild className="size-10 shrink-0 p-0" variant="ghost">
            <Link
              aria-label={t("backToFunnels")}
              to={funnel ? funnelBoardPath(funnel.id) : ROUTES.FUNNELS}
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </Link>
          </Button>
          <h1 className="text-xl font-bold sm:text-2xl">
            {t("configureFunnelTitle")}
          </h1>
        </div>
      </header>
      <div className="space-y-3 px-4 py-6 text-sm text-ink-70 sm:px-6 lg:px-8">
        {workspace?.role !== "owner" ? (
          <p>{t("readOnly")}</p>
        ) : funnels.isPending ? (
          <p role="status">{t("loadingFunnel")}</p>
        ) : funnels.isError && !funnels.data ? (
          <>
            <p className="text-danger" role="alert">
              {t("loadError")}
            </p>
            <Button
              onClick={() => void funnels.refetch()}
              size="sm"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              {t("retry")}
            </Button>
          </>
        ) : (
          <>
            <p>{t(funnel ? "statusUnavailable" : "funnelUnavailable")}</p>
            {funnel && (
              <Button asChild size="sm" variant="outline">
                <Link to={funnelSettingsPath(funnel.id)}>
                  {t("configureFunnelTitle")}
                </Link>
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export const Component = FunnelSettingsPage;
