import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { NeiraLogo } from "@/shared/ui/logo";

import { AdminAIManagement } from "./ui/admin-ai-management";
import {
  AdminConsoleAccess,
  AdminConsoleAccessPanel,
} from "./ui/admin-console-access";

export function Component() {
  const { t } = useTranslation("adminConsole");
  const { user } = useAuth();

  return (
    <div className="flex flex-1 flex-col bg-page text-ink">
      <header className="shrink-0 border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <NeiraLogo />
          <Button asChild className="min-h-11" size="sm" variant="ghost">
            <Link to={ROUTES.HOME}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t("back")}
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex w-full flex-1 flex-col">
        {user?.platform_role === "admin" && !user.impersonation ? (
          <AdminConsoleAccess key={user.id} userId={user.id}>
            {(lock) => (
              <div className="mx-auto w-full max-w-[1360px] space-y-5 px-4 py-7 sm:px-8 sm:py-9">
                <h1 className="text-2xl font-semibold">{t("title")}</h1>
                <AdminAIManagement onLock={lock} userId={user.id} />
              </div>
            )}
          </AdminConsoleAccess>
        ) : (
          <AdminConsoleAccessPanel>
            <p className="text-sm leading-6 text-muted">{t("denied")}</p>
          </AdminConsoleAccessPanel>
        )}
      </main>
    </div>
  );
}
