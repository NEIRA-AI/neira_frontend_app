import { languageTranslations } from "@/features/change-language";
import { themeTranslations } from "@/features/change-theme";
import { authTranslations } from "@/features/auth";
import { adminConsoleTranslations } from "@/features/admin-console";
import { agentsTranslations, agentsLiveTranslations } from "@/features/agents";
import { agentsPreviewTranslations } from "@/features/agents-preview";
import { billingTranslations } from "@/features/billing";
import { billingPreviewTranslations } from "@/features/billing-preview";
import { channelsTranslations } from "@/features/channels";
import { chatsTranslations } from "@/features/chats";
import { contactsTranslations } from "@/features/contacts";
import { dashboardTranslations } from "@/features/dashboard-layout";
import { dashboardPageTranslations } from "@/features/dashboard";
import { errorTranslations } from "@/features/error-boundary";
import { funnelsTranslations } from "@/features/funnels";
import { invitationsTranslations } from "@/features/invitations";
import { impersonationTranslations } from "@/features/impersonation";
import { membersTranslations } from "@/features/members";
import { notesTranslations } from "@/features/notes";
import { notFoundTranslations } from "@/features/not-found";
import { notificationsTranslations } from "@/features/notifications";
import { onboardingTranslations } from "@/features/onboarding";
import { settingsTranslations } from "@/features/settings";
import { workspacesTranslations } from "@/features/workspaces";

import { appTranslations } from "./translations";
import { toolsTranslations } from "@/features/tools";

export const defaultNS = "app";

const ru = {
  app: appTranslations.ru,
  auth: authTranslations.ru,
  adminConsole: adminConsoleTranslations.ru,
  agents: agentsTranslations.ru,
  agentsLive: agentsLiveTranslations.ru,
  tools: toolsTranslations.ru,
  agentsPreview: agentsPreviewTranslations.ru,
  billing: billingTranslations.ru,
  billingPreview: billingPreviewTranslations.ru,
  dashboard: dashboardTranslations.ru,
  dashboardPage: dashboardPageTranslations.ru,
  channels: channelsTranslations.ru,
  chats: chatsTranslations.ru,
  contacts: contactsTranslations.ru,
  error: errorTranslations.ru,
  funnels: funnelsTranslations.ru,
  invitations: invitationsTranslations.ru,
  impersonation: impersonationTranslations.ru,
  language: languageTranslations.ru,
  members: membersTranslations.ru,
  notes: notesTranslations.ru,
  notFound: notFoundTranslations.ru,
  notifications: notificationsTranslations.ru,
  onboarding: onboardingTranslations.ru,
  settings: settingsTranslations.ru,
  theme: themeTranslations.ru,
  workspaces: workspacesTranslations.ru,
};

const en = {
  app: appTranslations.en,
  auth: authTranslations.en,
  adminConsole: adminConsoleTranslations.en,
  agents: agentsTranslations.en,
  agentsLive: agentsLiveTranslations.en,
  tools: toolsTranslations.en,
  agentsPreview: agentsPreviewTranslations.en,
  billing: billingTranslations.en,
  billingPreview: billingPreviewTranslations.en,
  dashboard: dashboardTranslations.en,
  dashboardPage: dashboardPageTranslations.en,
  channels: channelsTranslations.en,
  chats: chatsTranslations.en,
  contacts: contactsTranslations.en,
  error: errorTranslations.en,
  funnels: funnelsTranslations.en,
  invitations: invitationsTranslations.en,
  impersonation: impersonationTranslations.en,
  language: languageTranslations.en,
  members: membersTranslations.en,
  notes: notesTranslations.en,
  notFound: notFoundTranslations.en,
  notifications: notificationsTranslations.en,
  onboarding: onboardingTranslations.en,
  settings: settingsTranslations.en,
  theme: themeTranslations.en,
  workspaces: workspacesTranslations.en,
} satisfies Record<keyof typeof ru, object>;

export const resources = { ru, en } as const;
