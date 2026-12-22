import { createBrowserRouter, redirect, replace } from "react-router";

import { captureHhOAuthCallback } from "@/features/channels";
import { RouteErrorBoundary } from "@/features/error-boundary";
import { NotFoundPage } from "@/features/not-found";
import {
  agentSectionPath,
  isAgentSection,
  ROUTES,
} from "@/shared/config/routes";
import { LoadingScreen } from "@/shared/ui/loading-screen";

import { App } from "./app";
import { Providers } from "./providers";
import {
  GuestOnlyRoute,
  ProtectedRoute,
  WorkspaceRequiredRoute,
} from "./route-guards";

// Strip sensitive callback parameters before Router takes its first snapshot.
captureHhOAuthCallback();

export const router = createBrowserRouter([
  {
    element: (
      <Providers>
        <App />
      </Providers>
    ),
    ErrorBoundary: RouteErrorBoundary,
    HydrateFallback: LoadingScreen,
    children: [
      {
        path: ROUTES.HOME,
        loader: () => redirect(ROUTES.DASHBOARD),
        Component: LoadingScreen,
      },
      {
        element: <GuestOnlyRoute />,
        children: [
          {
            path: ROUTES.SIGN_IN,
            lazy: () => import("@/features/auth/sign-in.page"),
          },
          {
            path: ROUTES.SIGN_UP,
            lazy: () => import("@/features/auth/sign-up.page"),
          },
          {
            path: ROUTES.FORGOT_PASSWORD,
            lazy: () => import("@/features/auth/forgot-password.page"),
          },
          {
            path: ROUTES.RESET_PASSWORD,
            lazy: () => import("@/features/auth/reset-password.page"),
          },
          {
            path: ROUTES.RESET_PASSWORD_LEGACY_LINK,
            lazy: () => import("@/features/auth/reset-password.page"),
          },
          {
            path: ROUTES.VERIFY,
            lazy: () => import("@/features/auth/verify.page"),
          },
        ],
      },
      {
        path: ROUTES.INVITATION,
        lazy: () => import("@/features/invitations/invitation.page"),
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: ROUTES.ADMIN_CONSOLE,
            lazy: () => import("@/features/admin-console/admin-console.page"),
          },
          {
            path: ROUTES.SELECT_WORKSPACE,
            lazy: () => import("@/features/workspaces/select-workspace.page"),
          },
          {
            lazy: () =>
              import("@/features/dashboard-layout/ui/dashboard-layout"),
            children: [
              {
                path: ROUTES.NOTIFICATIONS,
                lazy: () =>
                  import("@/features/notifications/notifications.page"),
              },
              {
                path: ROUTES.NOTIFICATION_SETTINGS,
                lazy: () =>
                  import("@/features/notifications/notification-settings.page"),
              },
              {
                element: <WorkspaceRequiredRoute />,
                children: [
                  {
                    path: ROUTES.DASHBOARD,
                    lazy: () => import("@/features/dashboard/dashboard.page"),
                  },
                  {
                    path: ROUTES.AGENTS,
                    lazy: () => import("@/features/agents/agents.page"),
                  },
                  {
                    path: ROUTES.TOOLS,
                    lazy: () => import("@/features/tools/tools.page"),
                  },
                  {
                    path: ROUTES.AGENT_SECTION,
                    loader: ({ params, request }) => {
                      if (!params.agentId)
                        throw new Response(null, { status: 404 });
                      const section = params.agentSection ?? "prompt";
                      if (!isAgentSection(section))
                        throw new Response(null, { status: 404 });
                      const url = new URL(request.url);
                      if (!params.agentSection || url.pathname.endsWith("/")) {
                        const path = agentSectionPath(params.agentId, section);
                        return replace(`${path}${url.search}`);
                      }
                      return null;
                    },
                    lazy: () => import("@/features/agents/agent.page"),
                  },
                  {
                    path: ROUTES.AGENTS_PREVIEW,
                    lazy: () =>
                      import("@/features/agents-preview/agents-preview.page"),
                  },
                  {
                    path: ROUTES.BILLING,
                    lazy: () => import("@/features/billing/billing.page"),
                  },
                  {
                    path: ROUTES.BILLING_PREVIEW,
                    lazy: () =>
                      import("@/features/billing-preview/billing-preview.page"),
                  },
                  {
                    path: ROUTES.AGENTS_PREVIEW_NEW,
                    lazy: () =>
                      import("@/features/agents-preview/create-agent-preview.page"),
                  },
                  {
                    path: ROUTES.AGENT_PREVIEW_DETAILS,
                    lazy: () =>
                      import("@/features/agents-preview/agent-preview.page"),
                  },
                  {
                    path: ROUTES.CHANNELS,
                    lazy: () => import("@/features/channels/channels.page"),
                  },
                  {
                    path: ROUTES.CONTACTS,
                    lazy: () => import("@/features/contacts/contacts.page"),
                  },
                  {
                    path: ROUTES.CONTACT_DETAILS,
                    lazy: () => import("@/features/contacts/contact.page"),
                  },
                  {
                    path: ROUTES.CHANNELS_CONNECT,
                    lazy: () =>
                      import("@/features/channels/connect-channel.page"),
                  },
                  {
                    path: ROUTES.HH_OAUTH_CALLBACK,
                    lazy: () =>
                      import("@/features/channels/hh-oauth-callback.page"),
                  },
                  {
                    path: ROUTES.WAZZUP_ACCOUNT,
                    lazy: () =>
                      import("@/features/channels/wazzup-account.page"),
                  },
                  {
                    path: ROUTES.CHANNEL_DETAILS,
                    lazy: () => import("@/features/channels/channel.page"),
                  },
                  {
                    path: ROUTES.FUNNELS,
                    lazy: () => import("@/features/funnels/funnels.page"),
                  },
                  {
                    path: ROUTES.FUNNEL_SETTINGS,
                    lazy: () =>
                      import("@/features/funnels/funnel-settings.page"),
                    // The parent renders the editor using the selected stage and tab.
                    children: [{ path: ROUTES.FUNNEL_STATUS, element: null }],
                  },
                  {
                    path: ROUTES.MESSAGES,
                    lazy: () => import("@/features/chats/chats.page"),
                  },
                  {
                    path: ROUTES.MESSAGE_CONVERSATION,
                    lazy: () => import("@/features/chats/chats.page"),
                  },
                  {
                    path: ROUTES.SETTINGS,
                    lazy: () => import("@/features/settings/settings.page"),
                  },
                ],
              },
            ],
          },
        ],
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
