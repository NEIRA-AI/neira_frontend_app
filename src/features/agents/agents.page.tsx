import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import { EmptyAgents } from "./ui/empty-agents";

export function Component() {
  const { t } = useTranslation("agents");

  return (
    <div className="min-h-full bg-page text-ink">
      <header className="sticky top-16 z-20 border-b border-line bg-page lg:top-0">
        <div className="mx-auto flex min-h-20 w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-[26px] font-semibold leading-tight">
              {t("title")}
            </h1>
            <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted">
              <span>{t("totalCount", { count: 0 })}</span>
              <span>{t("activeCount", { count: 0 })}</span>
            </p>
          </div>
          <Button aria-describedby="agent-creation-status" disabled size="sm">
            <Plus aria-hidden="true" className="size-4" />
            {t("createAgent")}
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <EmptyAgents />
      </main>
    </div>
  );
}
