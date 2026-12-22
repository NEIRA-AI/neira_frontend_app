import { isAxiosError } from "axios";
import { z } from "zod";

import { api, publicApi } from "@/shared/api/client";
import {
  SessionRejectedError,
  withAuthCookieLock,
} from "@/shared/api/auth-interceptors";
import type { components } from "@/shared/api/generated/schema";

const tokenSchema = z.object({
  access_token: z.string().min(1),
  token_type: z.literal("bearer"),
}) satisfies z.ZodType<components["schemas"]["TokenResponse"]>;

const twoFactorChallengeSchema = z.object({
  two_factor_required: z.literal(true),
  challenge_token: z.string().min(1),
  expires_in: z.number().positive(),
}) satisfies z.ZodType<components["schemas"]["TwoFactorChallengeResponse"]>;

const registrationPendingSchema = z.object({
  email: z.email(),
  verification_required: z.literal(true),
}) satisfies z.ZodType<components["schemas"]["RegistrationPendingResponse"]>;

const emailVerificationSchema = z.object({
  verified: z.literal(true),
  invitation_status: z
    .enum(["accepted", "unavailable"])
    .nullable()
    .optional()
    .default(null),
  session: tokenSchema.nullish(),
}) satisfies z.ZodType<components["schemas"]["EmailVerificationResponse"]>;

const emailVerificationResendSchema = z.object({
  detail: z.string(),
  resend: z
    .object({
      retry_after_seconds: z.number().int().positive(),
      hourly_limit: z.boolean(),
    })
    .nullish(),
}) satisfies z.ZodType<
  components["schemas"]["EmailVerificationResendResponse"]
>;

const workspaceSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  timezone: z.string().min(1),
});

const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  telegram: z.string().nullable(),
  avatar_url: z.string(),
  platform_role: z.string(),
  email_verified: z.boolean(),
  workspaces: z.array(workspaceSchema),
  last_deleted_workspace_name: z.string().nullable().optional().default(null),
  impersonation: z
    .object({
      id: z.string(),
      name: z.string(),
      email: z.string(),
    })
    .nullable()
    .optional()
    .default(null),
}) satisfies z.ZodType<components["schemas"]["MeResponse"]>;

export type SessionUser = z.infer<typeof userSchema>;
export type WorkspaceMembership = z.infer<typeof workspaceSchema>;
export type LoginInput = components["schemas"]["LoginRequest"];
export type RegisterInput = components["schemas"]["RegisterRequest"];
export type EmailVerificationInput = components["schemas"]["EmailCodeRequest"];
export type EmailVerificationResult = z.infer<typeof emailVerificationSchema>;

export async function fetchCurrentUser(
  signal?: AbortSignal,
): Promise<SessionUser> {
  const { data } = await api.get<unknown>("/auth/me", { signal });
  return userSchema.parse(data);
}

export type SignInResult =
  | { twoFactorRequired: false; accessToken: string }
  | { twoFactorRequired: true; challengeToken: string };

export async function signIn(input: LoginInput): Promise<SignInResult> {
  return withAuthCookieLock(async () => {
    const { data } = await publicApi.post<unknown>("/auth/login", input);
    const challenge = twoFactorChallengeSchema.safeParse(data);
    if (challenge.success) {
      return {
        twoFactorRequired: true,
        challengeToken: challenge.data.challenge_token,
      };
    }
    return {
      twoFactorRequired: false,
      accessToken: tokenSchema.parse(data).access_token,
    };
  });
}

export async function verifyTwoFactorLogin(
  input: components["schemas"]["LoginTwoFactorRequest"],
): Promise<string> {
  return withAuthCookieLock(async () => {
    const { data } = await publicApi.post<unknown>("/auth/login/2fa", input);
    return tokenSchema.parse(data).access_token;
  });
}

export async function signUp(input: RegisterInput): Promise<string> {
  return withAuthCookieLock(async () => {
    const { data } = await publicApi.post<unknown>("/auth/register", input);
    return registrationPendingSchema.parse(data).email;
  });
}

export async function verifyEmail(input: EmailVerificationInput) {
  return withAuthCookieLock(async () => {
    const { data } = await publicApi.post<unknown>("/auth/verify-email", input);
    return emailVerificationSchema.parse(data);
  });
}

export async function resendEmailVerification(email: string) {
  const input: components["schemas"]["EmailRequest"] = { email };
  const { data } = await publicApi.post<unknown>(
    "/auth/verify-email/resend",
    input,
  );
  return emailVerificationResendSchema.parse(data).resend;
}

export async function requestPasswordReset(email: string): Promise<void> {
  const input: components["schemas"]["EmailRequest"] = { email };
  await publicApi.post("/auth/password-reset/request", input);
}

export async function confirmPasswordReset(
  input: components["schemas"]["PasswordResetConfirmRequest"],
): Promise<void> {
  await publicApi.post("/auth/password-reset/confirm", input);
}

export async function refreshSession(): Promise<string> {
  return requestSessionToken("/auth/refresh");
}

export async function recoverImpersonationExit(): Promise<string> {
  return requestSessionToken("/auth/impersonation/stop");
}

export async function recoverImpersonationStart(): Promise<string> {
  return requestSessionToken("/auth/refresh", {
    "X-Neira-Recover-Impersonation-Start": "1",
  });
}

async function requestSessionToken(
  path: string,
  headers?: Record<string, string>,
): Promise<string> {
  try {
    const { data } = await publicApi.post<unknown>(path, undefined, {
      headers,
    });
    return tokenSchema.parse(data).access_token;
  } catch (error) {
    // A proxy can also return 401. Look for the API's explicit rejection.
    if (
      isAxiosError<{ detail?: unknown }>(error) &&
      error.response?.status === 401 &&
      error.response.data?.detail === "Unauthorized"
    ) {
      throw new SessionRejectedError("The server rejected the session", {
        cause: error,
      });
    }
    throw error;
  }
}

export async function endCurrentSession(): Promise<void> {
  await withAuthCookieLock(() =>
    api.post("/auth/logout", null, { skipAuthRefresh: true }),
  );
}

export async function startImpersonationSession(
  targetUserId: string,
): Promise<string> {
  const input: components["schemas"]["ImpersonationStartRequest"] = {
    target_user_id: targetUserId,
  };
  const { data } = await api.post<unknown>("/auth/impersonation/start", input, {
    skipAuthRefresh: true,
    identitySwitchRequest: true,
  });
  return tokenSchema.parse(data).access_token;
}

export async function stopImpersonationSession(): Promise<string> {
  const { data } = await api.post<unknown>("/auth/impersonation/stop", null, {
    skipAuthRefresh: true,
    identitySwitchRequest: true,
  });
  return tokenSchema.parse(data).access_token;
}
