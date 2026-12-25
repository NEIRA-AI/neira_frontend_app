import { ArrowLeft, Boxes, CreditCard, GitPullRequest } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { NeiraLogo } from "@/shared/ui/logo";

import { AdminAIManagement } from "./ui/admin-ai-management";
import {
  AdminConsoleAccess,
  AdminConsoleAccessPanel,
} from "./ui/admin-console-access";
import { AdminPayments } from "./ui/admin-payments";

const sections = [
  { name: "replies", icon: Boxes },
  { name: "classification", icon: GitPullRequest },
  { name: "payments", icon: CreditCard },
] as const;

function AdminConsoleSections({
  userId,
  onLock,
}: {
  userId: string;
  onLock: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  const [search, setSearch] = useSearchParams();
  const section = search.get("section");
  const activeSection =
    sections.find(({ name }) => name === section)?.name ?? "replies";
  const showPayments = activeSection === "payments";

  function sectionSearch(
    name: (typeof sections)[number]["name"] | "replacement",
  ) {
    const next = new URLSearchParams(search);
    if (name === "replies") next.delete("section");
    else next.set("section", name);
    return next;
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6">
      <nav
        aria-label={t("navigation.label")}
        className="grid gap-1 rounded-xl bg-subtle p-1.5 sm:grid-cols-3 lg:sticky lg:top-5 lg:grid-cols-1"
      >
        {sections.map(({ name, icon: Icon }) => (
          <Link
            aria-current={activeSection === name ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-2 rounded-lg px-2.5 py-2 text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-brand lg:px-3",
              activeSection === name
                ? "bg-surface font-semibold text-brand-strong"
                : "text-ink hover:bg-surface/75",
            )}
            key={name}
            to={{ search: sectionSearch(name).toString() }}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {t(`navigation.${name}`)}
          </Link>
        ))}
      </nav>
      <AdminAIManagement
        active={!showPayments}
        onLock={onLock}
        onSelectTab={(tab) =>
          setSearch(sectionSearch(tab), { preventScrollReset: true })
        }
        section={section}
        userId={userId}
      />
      {showPayments && <AdminPayments userId={userId} onLock={onLock} />}
    </div>
  );
}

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
        {user &&
        (user.platform_role === "admin" ||
          user.platform_role === "billing_manager") &&
        !user.impersonation ? (
          <AdminConsoleAccess
            key={`${user.id}-${user.platform_role}`}
            userId={user.id}
          >
            {(lock) => (
              <div className="mx-auto w-full max-w-[1360px] space-y-5 px-4 py-7 sm:px-8 sm:py-9">
                <h1 className="text-2xl font-semibold">{t("title")}</h1>
                {user.platform_role === "admin" ? (
                  <AdminConsoleSections onLock={lock} userId={user.id} />
                ) : (
                  <AdminPayments userId={user.id} onLock={lock} />
                )}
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
