export function isAgentModelQuery(queryKey: readonly unknown[]): boolean {
  const [scope, feature, workspaceId, , resource] = queryKey;
  return (
    scope === "private" &&
    feature === "agents" &&
    typeof workspaceId === "string" &&
    (resource === undefined ||
      resource === "publication" ||
      resource === "connections" ||
      resource === "test-sessions")
  );
}
