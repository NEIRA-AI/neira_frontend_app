import { useEffect, useState } from "react";
import { Outlet } from "react-router";

import { OnboardingGate } from "@/features/onboarding";
import { cn } from "@/shared/lib/cn";

import { ContactsBanner } from "./contacts-banner";
import { MobileNavigation } from "./mobile-navigation";
import { Sidebar } from "./sidebar";

const sidebarStorageKey = "neira.sidebar-collapsed";

function initialSidebarCollapsed() {
  try {
    return window.localStorage.getItem(sidebarStorageKey) === "true";
  } catch {
    return false;
  }
}

export function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    initialSidebarCollapsed,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(sidebarStorageKey, String(sidebarCollapsed));
    } catch {
      // The sidebar still responds when storage is unavailable.
    }
  }, [sidebarCollapsed]);

  return (
    <div
      className={cn(
        "min-h-[calc(100svh-var(--impersonation-banner-height,0px))] bg-page text-ink motion-reduce:transition-none lg:grid lg:transition-[grid-template-columns] lg:duration-260 lg:ease-[cubic-bezier(0.22,1,0.36,1)]",
        sidebarCollapsed
          ? "lg:grid-cols-[72px_minmax(0,1fr)]"
          : "lg:grid-cols-[220px_minmax(0,1fr)]",
      )}
    >
      <aside className="sticky top-0 z-30 hidden h-[calc(100dvh-var(--impersonation-banner-height,0px))] min-h-0 border-r border-line lg:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((value) => !value)}
        />
      </aside>
      <MobileNavigation />
      <main className="min-w-0">
        <ContactsBanner />
        <Outlet />
      </main>
      <OnboardingGate />
    </div>
  );
}

export const Component = DashboardLayout;
