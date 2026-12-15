import { api } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type AdminConsoleAccess =
  components["schemas"]["AdminConsoleAccessResponse"];

export async function getAdminConsoleAccess(signal?: AbortSignal) {
  const { data } = await api.get<AdminConsoleAccess>("/admin-console/access", {
    signal,
  });
  return data;
}

export async function authorizeAdminConsole(
  password: string,
  signal: AbortSignal,
) {
  const input: components["schemas"]["AdminConsoleAccessRequest"] = {
    current_password: password,
  };
  await api.post("/admin-console/access", input, { signal });
}

export async function recordAdminConsoleActivity(
  idleForMs: number,
  signal: AbortSignal,
) {
  const input: components["schemas"]["AdminConsoleActivityRequest"] = {
    idle_for_ms: idleForMs,
  };
  const { data } = await api.post<AdminConsoleAccess>(
    "/admin-console/access/activity",
    input,
    { signal },
  );
  return data;
}
