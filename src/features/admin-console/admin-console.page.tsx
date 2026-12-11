import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { NeiraLogo } from "@/shared/ui/logo";

import { AdminConsoleAccess } from "./ui/admin-console-access";

export function Component() {
  const { t } = useTranslation("adminConsole");
  const { user } = useAuth();

  return (
    <div className="flex flex-1 flex-col bg-page text-ink">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <NeiraLogo />
          <Button asChild size="sm" variant="ghost">
            <Link to={ROUTES.HOME}>{t("back")}</Link>
          </Button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-lg px-4 py-8 sm:px-8 sm:py-14">
        <Card className="space-y-4 p-5 sm:p-6">
          <h1 className="text-xl font-semibold">{t("title")}</h1>
          {user?.platform_role === "admin" && !user.impersonation ? (
            <AdminConsoleAccess key={user.id} userId={user.id} />
          ) : (
            <p className="text-sm leading-6 text-muted">{t("denied")}</p>
          )}
        </Card>
      </main>
    </div>
  );
}
