import { skipToken, useQuery } from "@tanstack/react-query";

import { useAuth } from "@/features/auth";

import { getCurrentOnboarding } from "../api/onboarding-api";

export const onboardingKey = (userId: string, workspaceId: string) =>
  ["private", "onboarding", userId, workspaceId] as const;

export function useCurrentOnboarding() {
  const { user, status, workspaceId } = useAuth();
  const enabled =
    status === "authenticated" &&
    !!user &&
    !user.impersonation &&
    !!workspaceId;

  return useQuery({
    queryKey: onboardingKey(user?.id ?? "", workspaceId ?? ""),
    queryFn: enabled
      ? ({ signal }) => getCurrentOnboarding(workspaceId!, signal)
      : skipToken,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}
