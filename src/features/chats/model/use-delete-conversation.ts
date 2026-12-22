import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate } from "react-router";

import { ROUTES } from "@/shared/config/routes";

import { deleteConversation } from "../api/conversations-api";
import { useChatNotificationSettings } from "./chat-notification-context";

type Target = { workspaceId: string; conversationId: string };

export type ConversationDeletion = {
  busy: boolean;
  error: Error | null;
  reset: () => void;
  confirm: () => void;
};

export function useDeleteConversation(
  workspaceId: string,
  conversationId: string,
): ConversationDeletion {
  const navigate = useNavigate();
  const { removeConversation } = useChatNotificationSettings();
  const { error, isPending, isSuccess, mutate, reset, variables } = useMutation(
    {
      mutationFn: (target: Target) =>
        deleteConversation(target.workspaceId, target.conversationId),
      networkMode: "always",
      onSuccess: (_result, target) =>
        removeConversation(target.workspaceId, target.conversationId),
    },
  );
  const isCurrent =
    variables?.workspaceId === workspaceId &&
    variables.conversationId === conversationId;

  useEffect(() => {
    if (!isSuccess) return;
    reset();
    if (isCurrent) void navigate(ROUTES.MESSAGES, { replace: true });
  }, [isCurrent, isSuccess, navigate, reset]);

  return {
    busy: isCurrent && isPending,
    error: isCurrent ? error : null,
    reset,
    confirm: () => mutate({ workspaceId, conversationId }),
  };
}
