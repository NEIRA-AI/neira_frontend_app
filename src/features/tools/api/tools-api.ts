import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type ToolCatalogRead = components["schemas"]["ToolCatalogRead"];
export type ToolSelection = components["schemas"]["ToolSelection"];
export type LocalizedToolText = components["schemas"]["LocalizedToolText"];

export const toolCatalogQueryKey = (workspaceId: string) =>
  ["private", "tools", workspaceId] as const;

export async function getToolCatalog(): Promise<ToolCatalogRead[]> {
  const { data } = await api.get<ToolCatalogRead[]>("/tools", {
    workspace: true,
  });
  return data;
}
