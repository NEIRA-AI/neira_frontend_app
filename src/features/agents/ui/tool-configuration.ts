import type { ToolActionRead, ToolSelection } from "@/features/tools";

export function changeToolAction(
  actions: ToolActionRead[],
  enabled: string[],
  id: string,
  checked: boolean,
) {
  if (!checked) {
    return actions
      .filter(
        (action) =>
          enabled.includes(action.id) &&
          action.id !== id &&
          !action.requires?.includes(id),
      )
      .map((action) => action.id);
  }
  const prerequisites =
    actions.find((action) => action.id === id)?.requires ?? [];
  const next = new Set([...enabled, id, ...prerequisites]);
  return actions
    .filter((action) => next.has(action.id))
    .map((action) => action.id);
}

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
