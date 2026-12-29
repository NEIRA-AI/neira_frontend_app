import { api, publicApi } from "@/shared/api/client";
import type { components } from "@/shared/api/generated/schema";

export type InvitationPreview =
  components["schemas"]["InvitationPublicResponse"];

export type IncomingInvitation = components["schemas"]["IncomingInvitation"];

export async function fetchIncomingInvitations(
  signal?: AbortSignal,
): Promise<IncomingInvitation[]> {
  const { data } = await api.get<
    components["schemas"]["IncomingInvitationsResponse"]
  >("/invitations", { signal });
  return data.invitations;
}

export async function fetchInvitation(
  token: string,
): Promise<InvitationPreview> {
  const { data } = await publicApi.get<InvitationPreview>(
    `/invitations/${encodeURIComponent(token)}`,
  );
  return data;
}

export async function acceptInvitation(token: string): Promise<void> {
  await api.post(`/invitations/${encodeURIComponent(token)}/accept`);
}

export async function declineInvitation(token: string): Promise<void> {
  await api.post(`/invitations/${encodeURIComponent(token)}/decline`);
}
