import { useQuery } from "@tanstack/react-query";

import {
  getPromptVersion,
  listPromptVersions,
  promptVersionQueryKey,
  promptVersionsQueryKey,
} from "../api/agents-api";

export function usePromptVersions(workspaceId: string, agentId: string) {
  return useQuery({
    queryKey: promptVersionsQueryKey(workspaceId, agentId),
    queryFn: () => listPromptVersions(agentId),
    enabled: Boolean(workspaceId && agentId),
  });
}

export function usePromptVersion(
  workspaceId: string,
  agentId: string,
  versionId: string | null,
) {
  return useQuery({
    queryKey: promptVersionQueryKey(workspaceId, agentId, versionId ?? ""),
    queryFn: () => getPromptVersion(agentId, versionId ?? ""),
    enabled: Boolean(workspaceId && agentId && versionId),
  });
}
