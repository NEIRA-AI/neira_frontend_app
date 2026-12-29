import { createContext, useContext } from "react";

import type {
  EmailVerificationInput,
  EmailVerificationResult,
  LoginInput,
  RegisterInput,
  SessionUser,
  WorkspaceMembership,
} from "../api/auth-api";

export type AuthContextValue = {
  status: "loading" | "authenticated" | "unauthenticated" | "error";
  user: SessionUser | null;
  workspaces: WorkspaceMembership[];
  workspaceId: string | null;
  /** Name of the open workspace that disappeared during this session. */
  lostWorkspaceName: string | null;
  dismissLostWorkspace: () => void;
  login: (
    input: LoginInput,
  ) => Promise<
    | { twoFactorRequired: false }
    | { twoFactorRequired: true; challengeToken: string }
  >;
  completeTwoFactorLogin: (input: {
    challenge_token: string;
    code: string;
  }) => Promise<void>;
  register: (input: RegisterInput) => Promise<string>;
  completeEmailVerification: (
    input: EmailVerificationInput,
  ) => Promise<EmailVerificationResult>;
  logout: () => Promise<void>;
  startImpersonation: (targetUserId: string) => Promise<void>;
  stopImpersonation: () => Promise<void>;
  selectWorkspace: (id: string) => void;
  updateCurrentUser: (
    update: (current: SessionUser) => SessionUser,
    selection?:
      | { type: "current" }
      | { type: "after-delete"; deletedWorkspaceId: string }
      | { type: "select"; workspaceId: string },
  ) => SessionUser | null;
  refreshCurrentUser: (
    selection?:
      | { type: "current" }
      | { type: "after-delete"; deletedWorkspaceId: string }
      | { type: "select"; workspaceId: string },
  ) => Promise<SessionUser>;
  retrySession: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return auth;
}
