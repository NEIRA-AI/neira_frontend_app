import { useQuery } from "@tanstack/react-query";

import {
  agentReplySettingsQueryKey,
  getAgentReplySettings,
} from "../api/agent-reply-settings-api";

export function useAgentReplySettings(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: agentReplySettingsQueryKey(workspaceId, agentId),
    queryFn: () => getAgentReplySettings(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}
