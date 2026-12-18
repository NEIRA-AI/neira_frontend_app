import { useCallback, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams, useSearchParams } from "react-router";

import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";

import type { ChatMessage, Conversation } from "./api/conversations-api";
import { useDeleteConversation } from "./model/use-delete-conversation";
import {
  useConversation,
  useListConversations,
} from "./model/use-list-conversations";
import { useListMessages } from "./model/use-list-messages";
import { ActiveConversation } from "./ui/active-conversation";
import { ConversationList } from "./ui/conversation-list";

function uniqueConversations(pages: Conversation[][]): Conversation[] {
  const seen = new Set<string>();
  return pages.flatMap((items) =>
    items.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    }),
  );
}

function chronologicalMessages(pages: ChatMessage[][]): ChatMessage[] {
  const byId = new Map<string, ChatMessage>();
  pages.forEach((items) => items.forEach((item) => byId.set(item.id, item)));
  return Array.from(byId.values()).sort((a, b) => a.sequence - b.sequence);
}

function ChatsPage() {
  const { t } = useTranslation("chats");
  const { workspaceId, workspaces } = useAuth();
  const { conversationId } = useParams<"conversationId">();
  const workspace = workspaceId ?? "";
  const role = workspaces.find((item) => item.id === workspaceId)?.role;
  const canDelete = role === "owner" || role === "admin";
  const canSend = role === "owner" || role === "admin" || role === "manager";
  const selectedId = conversationId ?? "";
  const deletion = useDeleteConversation(workspace, selectedId);
  const conversationsQuery = useListConversations(workspace);
  const conversationQuery = useConversation(workspace, selectedId);
  const conversationUnavailable = conversationQuery.data === null;
  const messagesQuery = useListMessages(
    workspace,
    selectedId,
    !conversationUnavailable,
  );
  const {
    fetchNextPage: fetchNextConversationsPage,
    hasNextPage: hasNextConversationsPage,
    isFetchingNextPage: isFetchingNextConversationsPage,
  } = conversationsQuery;
  const {
    fetchNextPage: fetchNextMessagesPage,
    hasNextPage: hasNextMessagesPage,
    isFetchingNextPage: isFetchingNextMessagesPage,
  } = messagesQuery;
  const conversations = useMemo(
    () =>
      uniqueConversations(
        conversationsQuery.data?.pages.map((page) => page.items) ?? [],
      ).filter((item) => !conversationUnavailable || item.id !== selectedId),
    [conversationUnavailable, conversationsQuery.data, selectedId],
  );
  const messages = useMemo(
    () =>
      chronologicalMessages(
        messagesQuery.data?.pages.map((page) => page.items) ?? [],
      ),
    [messagesQuery.data],
  );
  const selectedConversation =
    conversationQuery.data ??
    conversations.find((conversation) => conversation.id === selectedId) ??
    null;

  const loadMoreConversations = useCallback(() => {
    if (hasNextConversationsPage && !isFetchingNextConversationsPage) {
      void fetchNextConversationsPage();
    }
  }, [
    fetchNextConversationsPage,
    hasNextConversationsPage,
    isFetchingNextConversationsPage,
  ]);

  const loadOlderMessages = useCallback(() => {
    if (hasNextMessagesPage && !isFetchingNextMessagesPage) {
      void fetchNextMessagesPage();
    }
  }, [fetchNextMessagesPage, hasNextMessagesPage, isFetchingNextMessagesPage]);

  return (
    <div className="h-[calc(100dvh-4rem-var(--impersonation-banner-height,0px))] min-h-[calc(100dvh-4rem-var(--impersonation-banner-height,0px))] min-w-0 bg-page text-ink lg:h-[calc(100dvh-var(--impersonation-banner-height,0px))] lg:min-h-[calc(100dvh-var(--impersonation-banner-height,0px))]">
      <div className="grid h-full min-h-0 min-w-0 grid-cols-1 md:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <div
          className={`min-h-0 min-w-0 ${selectedId ? "hidden md:block" : ""}`}
        >
          <ConversationList
            conversations={conversations}
            hasNextPage={Boolean(conversationsQuery.hasNextPage)}
            isError={conversationsQuery.isError}
            isFetchingNextPage={conversationsQuery.isFetchingNextPage}
            isPending={conversationsQuery.isPending}
            onLoadMore={loadMoreConversations}
            onRetry={() => void conversationsQuery.refetch()}
            selectedId={selectedId || null}
          />
        </div>
        {conversationUnavailable ? (
          <div className="flex min-h-0 items-center justify-center px-8 text-center">
            <div>
              <h2 className="text-lg font-semibold">
                {t("conversationUnavailable")}
              </h2>
              <Button asChild className="mt-4" variant="outline">
                <Link replace to={ROUTES.MESSAGES}>
                  {t("backToConversations")}
                </Link>
              </Button>
            </div>
          </div>
        ) : selectedId ? (
          <ActiveConversation
            canSend={canSend}
            conversation={selectedConversation}
            conversationId={selectedId}
            deletion={canDelete && selectedConversation ? deletion : null}
            key={`${workspace}:${selectedId}`}
            hasNextPage={Boolean(messagesQuery.hasNextPage)}
            isError={messagesQuery.isError}
            isFetchingNextPage={messagesQuery.isFetchingNextPage}
            isPending={messagesQuery.isPending}
            messages={messages}
            onLoadMore={loadOlderMessages}
            onRetry={() => void messagesQuery.refetch()}
            workspaceId={workspace}
          />
        ) : (
          <div className="hidden min-h-0 items-center justify-center px-8 text-center md:flex">
            <div>
              <h2 className="text-lg font-semibold">
                {t("selectConversation")}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {t("selectConversationHelp")}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Component() {
  const { t } = useTranslation("chats");
  const { conversationId } = useParams<"conversationId">();
  const { workspaceId, workspaces, selectWorkspace } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedWorkspace = conversationId
    ? searchParams.get("workspaceId")
    : null;
  const canAccess = workspaces.some(({ id }) => id === requestedWorkspace);

  useEffect(() => {
    if (!requestedWorkspace || !canAccess) return;
    if (requestedWorkspace !== workspaceId) {
      selectWorkspace(requestedWorkspace);
      return;
    }
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params);
        next.delete("workspaceId");
        return next;
      },
      { replace: true },
    );
  }, [
    canAccess,
    requestedWorkspace,
    selectWorkspace,
    setSearchParams,
    workspaceId,
  ]);

  if (requestedWorkspace && !canAccess) {
    return (
      <p className="p-6 text-sm text-muted" role="status">
        {t("conversationWorkspaceUnavailable")}
      </p>
    );
  }
  if (requestedWorkspace && requestedWorkspace !== workspaceId) return null;
  return <ChatsPage />;
}
