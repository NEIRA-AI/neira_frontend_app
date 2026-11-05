import type { ToolSelection } from "@/features/tools";

export function toolConfigurationKey(configuration: ToolSelection[]) {
  return JSON.stringify(
    configuration
      .map((tool) => ({
        tool_id: tool.tool_id,
        enabled: tool.enabled,
        enabled_actions: tool.enabled ? [...tool.enabled_actions].sort() : [],
      }))
      .sort((left, right) => left.tool_id.localeCompare(right.tool_id)),
  );
}
