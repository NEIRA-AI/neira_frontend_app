import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { LanguageSwitcher } from "@/features/change-language";

import "./auth-layout.css";

export function AuthLayout({ children }: { children: ReactNode }) {
  const { t } = useTranslation("auth");

  return (
    <div className="relative isolate flex min-h-[calc(100dvh-var(--impersonation-banner-height,0px))] flex-col bg-surface pt-[env(safe-area-inset-top)] text-ink sm:bg-page">
      <div
        aria-hidden="true"
        className="auth-pattern pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] sm:h-full"
      />
      <main className="flex w-full flex-1 justify-center sm:items-center sm:px-6 sm:pt-10">
        <div className="w-full max-w-[440px] px-5 pt-2 pb-8 sm:rounded-3xl sm:bg-surface sm:p-10 sm:shadow-[0_24px_70px_#00000059]">
          {children}
        </div>
      </main>
      <footer className="flex items-center justify-center gap-4 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <LanguageSwitcher />
        <a
          className="rounded-lg bg-surface px-3 py-2 text-sm text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          href="https://t.me/neira_help"
          rel="noreferrer"
          target="_blank"
        >
          {t("authLayout.support")}
        </a>
      </footer>
    </div>
  );
}
