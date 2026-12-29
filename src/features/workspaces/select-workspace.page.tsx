import { Navigate, useLocation, useNavigate } from "react-router";

import {
  AuthLayout,
  authReturnPath,
  useAuth,
  useSignOut,
} from "@/features/auth";
import { useIncomingInvitations } from "@/features/invitations";
import { ROUTES } from "@/shared/config/routes";
import { LoadingScreen } from "@/shared/ui/loading-screen";

import { useCreateWorkspace } from "./model/use-create-workspace";
import { NoWorkspaces } from "./ui/no-workspaces";

function SelectWorkspacePage() {
  const { user, workspaceId } = useAuth();
  const { signOut, signingOut } = useSignOut();
  const createWorkspace = useCreateWorkspace();
  const invitations = useIncomingInvitations();
  const location = useLocation();
  const navigate = useNavigate();
  const destination = authReturnPath(location.state);
  const target =
    destination === ROUTES.SELECT_WORKSPACE ? ROUTES.HOME : destination;

  if (destination.startsWith("/invites/")) {
    return <Navigate replace to={destination} />;
  }
  if (workspaceId) return <Navigate replace to={target} />;
  if (invitations.isPending) return <LoadingScreen />;

  return (
    <AuthLayout>
      <NoWorkspaces
        createError={createWorkspace.isError}
        creating={createWorkspace.isPending}
        deletedWorkspaceName={user?.last_deleted_workspace_name ?? null}
        invitations={invitations.data ?? []}
        onAccepted={() => void navigate(target, { replace: true })}
        onCreate={(name) =>
          createWorkspace.mutate(
            { name, switchToNew: true },
            { onSuccess: () => void navigate(target, { replace: true }) },
          )
        }
        onSignOut={() => void signOut()}
        signingOut={signingOut}
      />
    </AuthLayout>
  );
}

export const Component = SelectWorkspacePage;
