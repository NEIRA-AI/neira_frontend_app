import { useQuery } from "@tanstack/react-query";

import { useAuth } from "@/features/auth";

import { fetchIncomingInvitations } from "../api/invitations-api";

export const incomingInvitationsQueryKey = (userId: string) =>
  ["private", "incoming-invitations", userId] as const;

/** Invitations waiting for the signed-in user's decision. */
export function useIncomingInvitations() {
  const { user } = useAuth();

  return useQuery({
    queryKey: incomingInvitationsQueryKey(user?.id ?? ""),
    queryFn: ({ signal }) => fetchIncomingInvitations(signal),
    enabled: Boolean(user),
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}
