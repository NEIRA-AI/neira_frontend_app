import {
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import type { CSSProperties, PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";
import { Toaster } from "sonner";

import { AuthProvider, restoreSession } from "@/features/auth";
import { ChatNotifications } from "@/features/chats";
import { installAuthInterceptors } from "@/shared/api/auth-interceptors";

import { RealtimeClient } from "./realtime-client";

installAuthInterceptors(restoreSession);
// A document opened offline did not receive the browser's offline event.
onlineManager.setOnline(navigator.onLine);
const queryClient = new QueryClient();
queryClient.setQueryDefaults(["private"], { refetchOnWindowFocus: false });

const toasterStyle = {
  "--normal-bg": "var(--ui-surface)",
  "--normal-bg-hover": "var(--ui-subtle)",
  "--normal-border": "var(--ui-line)",
  "--normal-border-hover": "var(--ui-line)",
  "--normal-text": "var(--ui-ink)",
} as CSSProperties;

export function Providers({ children }: PropsWithChildren) {
  const { t } = useTranslation("app");

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ChatNotifications>
          <RealtimeClient />
          {children}
        </ChatNotifications>
      </AuthProvider>
      <Toaster
        closeButton
        containerAriaLabel={t("toastRegion")}
        mobileOffset={{ top: 80, right: 20, left: 20 }}
        offset={{ top: 80, right: "clamp(20px, 4vw, 40px)" }}
        position="top-right"
        style={toasterStyle}
        toastOptions={{
          classNames: { title: "wrap-anywhere" },
          closeButtonAriaLabel: t("dismissToast"),
        }}
      />
    </QueryClientProvider>
  );
}
