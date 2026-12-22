import { generatePath } from "react-router";

export const ROUTES = {
  HOME: "/",
  SIGN_IN: "/auth/sign-in",
  SIGN_UP: "/auth/sign-up",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  RESET_PASSWORD_LEGACY_LINK: "/auth/reset",
  SELECT_WORKSPACE: "/auth/select-workspace",
  VERIFY: "/auth/verify",
  INVITATION: "/invites/:token",
  ADMIN_CONSOLE: "/admin-console",
  DASHBOARD: "/dashboard",
  AGENTS: "/agents",
  TOOLS: "/tools",
  AGENT_DETAILS: "/agents/:agentId",
  AGENT_SECTION: "/agents/:agentId/:agentSection?",
  AGENTS_PREVIEW: "/agents-preview",
  BILLING: "/billing",
  BILLING_PREVIEW: "/billing-preview",
  AGENTS_PREVIEW_NEW: "/agents-preview/new",
  AGENT_PREVIEW_DETAILS: "/agents-preview/:agentId",
  CHANNELS: "/channels",
  CONTACTS: "/contacts",
  CONTACT_DETAILS: "/contacts/:contactId",
  CHANNELS_CONNECT: "/channels/connect",
  WAZZUP_ACCOUNT: "/channels/wazzup/:accountId",
  HH_OAUTH_CALLBACK: "/channels/hh/callback",
  CHANNEL_DETAILS: "/channels/:channelId",
  FUNNELS: "/funnels",
  FUNNEL_SETTINGS: "/funnels/:funnelId/settings",
  FUNNEL_STATUS:
    "/funnels/:funnelId/settings/statuses/:statusId/:statusSection?",
  MESSAGES: "/messages",
  MESSAGE_CONVERSATION: "/messages/:conversationId",
  NOTIFICATIONS: "/notifications",
  NOTIFICATION_SETTINGS: "/notifications/settings",
  SETTINGS: "/settings",
} as const;

export const AGENT_SECTIONS = [
  "prompt",
  "settings",
  "connections",
  "statistics",
] as const;
export type AgentSection = (typeof AGENT_SECTIONS)[number];

export const FUNNEL_STATUS_SECTIONS = [
  "general",
  "follow-up",
  "handoff",
  "amocrm",
] as const;
export type FunnelStatusSection = (typeof FUNNEL_STATUS_SECTIONS)[number];

export function isFunnelStatusSection(
  value: string,
): value is FunnelStatusSection {
  return FUNNEL_STATUS_SECTIONS.some((section) => section === value);
}

export function isAgentSection(
  value: string | undefined,
): value is AgentSection {
  return AGENT_SECTIONS.some((section) => section === value);
}

export type PathParams = {
  [ROUTES.AGENT_DETAILS]: {
    agentId: string;
  };
  [ROUTES.AGENT_SECTION]: {
    agentId: string;
    agentSection?: AgentSection;
  };
  [ROUTES.AGENT_PREVIEW_DETAILS]: {
    agentId: string;
  };
  [ROUTES.CHANNEL_DETAILS]: {
    channelId: string;
  };
  [ROUTES.WAZZUP_ACCOUNT]: {
    accountId: string;
  };
  [ROUTES.CONTACT_DETAILS]: {
    contactId: string;
  };
  [ROUTES.FUNNEL_SETTINGS]: {
    funnelId: string;
  };
  [ROUTES.FUNNEL_STATUS]: {
    funnelId: string;
    statusId: string;
    statusSection?: FunnelStatusSection;
  };
  [ROUTES.INVITATION]: {
    token: string;
  };
  [ROUTES.MESSAGE_CONVERSATION]: {
    conversationId: string;
  };
};

declare module "react-router" {
  interface Register {
    params: PathParams;
  }
}

export function agentPreviewDetailsPath(agentId: string) {
  return generatePath(ROUTES.AGENT_PREVIEW_DETAILS, { agentId });
}

export function agentDetailsPath(agentId: string) {
  return agentSectionPath(agentId, "prompt");
}

export function agentSectionPath(agentId: string, agentSection: AgentSection) {
  return generatePath(ROUTES.AGENT_SECTION, { agentId, agentSection });
}

export function channelDetailsPath(channelId: string) {
  return generatePath(ROUTES.CHANNEL_DETAILS, { channelId });
}

export function wazzupAccountPath(accountId: string) {
  return generatePath(ROUTES.WAZZUP_ACCOUNT, { accountId });
}

export function wazzupAccountsPath() {
  return `${ROUTES.CHANNELS_CONNECT}?provider=whatsapp_wazzup`;
}

export function telegramPremiumReconnectPath(channelId: string) {
  return `${ROUTES.CHANNELS_CONNECT}?${new URLSearchParams({ reconnect: channelId })}`;
}

export function contactDetailsPath(contactId: string) {
  return generatePath(ROUTES.CONTACT_DETAILS, { contactId });
}

export function funnelBoardPath(funnelId: string) {
  return `${ROUTES.FUNNELS}?${new URLSearchParams({ funnel: funnelId })}`;
}

export function funnelSettingsPath(funnelId: string) {
  return generatePath(ROUTES.FUNNEL_SETTINGS, { funnelId });
}

export function funnelStatusPath(
  funnelId: string,
  statusId: string,
  section: FunnelStatusSection = "general",
) {
  return generatePath(ROUTES.FUNNEL_STATUS, {
    funnelId,
    statusId,
    statusSection: section === "general" ? null : section,
  });
}

export function messageConversationPath(conversationId: string) {
  return generatePath(ROUTES.MESSAGE_CONVERSATION, { conversationId });
}
