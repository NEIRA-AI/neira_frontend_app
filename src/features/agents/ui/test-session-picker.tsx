import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown, Pencil, Plus, Trash2 } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import type { TestSessionSummary } from "../api/agent-test-api";
import { useDeleteTestSession } from "../model/use-delete-test-session";
import { useRenameTestSession } from "../model/use-rename-test-session";
import { AgentLiveConfirmDialog } from "./agent-live-confirm-dialog";
import { testSessionError, testSessionErrorCode } from "./test-session-error";

export function TestSessionPicker({
  workspaceId,
  agentId,
  sessions,
  selectedId,
  disabled,
  onSelect,
  onNew,
  onDeleted,
  hasMore,
  loadingMore,
  onLoadMore,
}: {
  workspaceId: string;
  agentId: string;
  sessions: TestSessionSummary[];
  selectedId: string | null;
  disabled: boolean;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDeleted: (id: string) => void;
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
}) {
  const { t, i18n } = useTranslation("agents");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<TestSessionSummary | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const openedWithPointer = useRef(false);
  const rowButtons = useRef(new Map<string, HTMLButtonElement>());
  const restoreRow = useRef<string | null>(null);
  const restoreTrigger = useRef(false);
  const rename = useRenameTestSession(workspaceId, agentId);
  const remove = useDeleteTestSession(workspaceId, agentId);
  const pending = rename.isPending || remove.isPending;
  const label = (session: TestSessionSummary) =>
    session.name ??
    t("chat.sessionOption", {
      date: new Intl.DateTimeFormat(i18n.language, {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(session.created_at)),
    });
  const selected = sessions.find((session) => session.id === selectedId);
  useLayoutEffect(() => {
    if (editing && !rename.isPending && inputRef.current) {
      inputRef.current.focus();
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
    } else if (!editing && restoreRow.current) {
      rowButtons.current.get(restoreRow.current)?.focus();
      restoreRow.current = null;
    }
  }, [editing, rename.isPending]);
  useLayoutEffect(() => {
    if (!deleting && restoreTrigger.current) {
      triggerRef.current?.focus();
      restoreTrigger.current = false;
    }
  }, [deleting]);

  async function saveName(session: TestSessionSummary) {
    if (!name.trim() || pending) return;
    setError(null);
    try {
      await rename.mutateAsync({
        sessionId: session.id,
        input: { name: name.trim(), expected_revision: session.revision },
      });
      restoreRow.current = session.id;
      setEditing(null);
    } catch (reason) {
      setError(
        testSessionErrorCode(reason) === "test_configuration_conflict"
          ? t("testSessions.renameConflict")
          : testSessionError(reason, t),
      );
    }
  }

  function closeDelete() {
    restoreTrigger.current = true;
    setDeleting(null);
    setError(null);
  }

  return (
    <>
      <Popover.Root
        open={open && !disabled}
        onOpenChange={(value) => {
          if (!pending) {
            setOpen(value);
            setEditing(null);
            setError(null);
          }
        }}
      >
        <Popover.Trigger asChild>
          <Button
            ref={triggerRef}
            onPointerDown={() => {
              openedWithPointer.current = true;
            }}
            onKeyDown={() => {
              openedWithPointer.current = false;
            }}
            aria-label={t("chat.historyLabel")}
            className="min-h-9 min-w-0 flex-1 justify-between gap-2 rounded-lg px-3 font-normal"
            disabled={disabled}
            variant="outline"
          >
            <span className="truncate">
              {selected ? label(selected) : t("chat.newSessionOption")}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-muted"
            />
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            ref={contentRef}
            onOpenAutoFocus={(event) => {
              if (openedWithPointer.current) {
                event.preventDefault();
                contentRef.current?.focus({ preventScroll: true });
              }
            }}
            aria-label={t("chat.historyLabel")}
            align="end"
            collisionPadding={12}
            sideOffset={6}
            className="z-50 w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-xl border border-line bg-surface p-1.5 text-ink shadow-lg outline-none"
            onEscapeKeyDown={(event) => {
              if (editing) {
                event.preventDefault();
                restoreRow.current = editing;
                setEditing(null);
                setError(null);
              }
            }}
          >
            <button
              className="mb-1.5 flex w-full cursor-pointer items-center gap-3 rounded-lg bg-brand-soft px-3 py-3 text-left text-brand hover:bg-brand-soft/70 focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50"
              disabled={pending}
              onClick={() => {
                onNew();
                setOpen(false);
              }}
              type="button"
            >
              <Plus aria-hidden="true" className="size-5 shrink-0" />
              <span className="min-w-0">
                <span className="block text-sm font-medium">
                  {t("chat.newSession")}
                </span>
                <span className="mt-0.5 block text-xs leading-4">
                  {t("testSessions.newDescription")}
                </span>
              </span>
            </button>
            <ul
              className="max-h-[min(360px,55dvh)] overflow-y-auto overscroll-contain"
              aria-label={t("chat.historyLabel")}
            >
              {sessions.map((session) => (
                <li
                  className={cn(
                    "group relative flex min-h-11 items-center gap-1 rounded-lg",
                    selectedId === session.id
                      ? "bg-brand-soft text-brand"
                      : "hover:bg-subtle",
                  )}
                  key={session.id}
                >
                  {editing === session.id ? (
                    <form
                      className="flex min-w-0 flex-1 items-center gap-1 p-1"
                      onSubmit={(event) => {
                        event.preventDefault();
                        void saveName(session);
                      }}
                    >
                      <Input
                        aria-label={t("testSessions.name")}
                        className="min-h-9 min-w-0 rounded-lg px-2"
                        disabled={pending}
                        maxLength={120}
                        onChange={(event) => setName(event.target.value)}
                        ref={inputRef}
                        value={name}
                      />
                      <Button
                        aria-label={t("testSessions.saveName")}
                        className="size-9 shrink-0 p-0"
                        disabled={pending || !name.trim()}
                        title={t("testSessions.saveName")}
                        type="submit"
                        variant="ghost"
                      >
                        <Check aria-hidden="true" className="size-4" />
                      </Button>
                    </form>
                  ) : (
                    <>
                      <button
                        ref={(element) => {
                          if (element)
                            rowButtons.current.set(session.id, element);
                          else rowButtons.current.delete(session.id);
                        }}
                        aria-current={
                          selectedId === session.id ? "true" : undefined
                        }
                        className="relative flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg py-2.5 pr-20 pl-3 text-left text-sm focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50"
                        disabled={pending}
                        onClick={() => {
                          onSelect(session.id);
                          setOpen(false);
                        }}
                        title={label(session)}
                        type="button"
                      >
                        <span className="truncate">{label(session)}</span>
                        {selectedId === session.id && (
                          <Check
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 opacity-100 transition-opacity duration-150 ease-out group-hover:opacity-0 group-has-[:focus-visible]:opacity-0 motion-reduce:transition-none [@media(hover:none)]:opacity-0"
                          />
                        )}
                      </button>
                      <div className="pointer-events-none absolute top-1/2 right-1 flex -translate-y-1/2 opacity-0 transition-opacity duration-150 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:opacity-100 motion-reduce:transition-none [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100">
                        <Button
                          aria-label={`${t("testSessions.rename")}: ${label(session)}`}
                          className="size-8 p-0 text-muted-strong"
                          disabled={pending}
                          onClick={() => {
                            setEditing(session.id);
                            setName(label(session));
                            setError(null);
                          }}
                          title={t("testSessions.rename")}
                          variant="ghost"
                        >
                          <Pencil aria-hidden="true" className="size-3.5" />
                        </Button>
                        <Button
                          aria-label={`${t("testSessions.delete")}: ${label(session)}`}
                          className="size-8 p-0 text-muted-strong hover:text-danger"
                          disabled={pending}
                          onClick={() => {
                            setDeleting(session);
                            setOpen(false);
                            setError(null);
                          }}
                          title={t("testSessions.delete")}
                          variant="ghost"
                        >
                          <Trash2 aria-hidden="true" className="size-3.5" />
                        </Button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
            {hasMore && (
              <Button
                className="mt-1 w-full"
                disabled={loadingMore || pending}
                onClick={onLoadMore}
                size="sm"
                variant="ghost"
              >
                {loadingMore ? t("chat.loading") : t("testSessions.more")}
              </Button>
            )}
            {error && (
              <p
                className="px-3 py-2 text-xs leading-5 text-danger"
                role="alert"
              >
                {error}
              </p>
            )}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {deleting && (
        <AgentLiveConfirmDialog
          danger
          title={t("testSessions.deleteTitle", { name: label(deleting) })}
          description={t("testSessions.deleteDescription")}
          confirmLabel={t("testSessions.delete")}
          error={error ?? undefined}
          pending={remove.isPending}
          onClose={closeDelete}
          onConfirm={() => {
            const current =
              sessions.find((item) => item.id === deleting.id) ?? deleting;
            setError(null);
            void remove
              .mutateAsync({
                sessionId: current.id,
                revision: current.revision,
              })
              .then(
                () => {
                  onDeleted(current.id);
                  closeDelete();
                },
                (reason: unknown) => setError(testSessionError(reason, t)),
              );
          }}
        />
      )}
    </>
  );
}
