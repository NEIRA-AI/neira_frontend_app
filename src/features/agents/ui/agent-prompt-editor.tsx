import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { isAxiosError } from "axios";
import { Check, ChevronDown, History, RotateCcw, Save, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import type { PromptVersionRead } from "../api/agents-api";

import { useCreatePromptVersion } from "../model/use-create-prompt-version";
import {
  usePromptVersion,
  usePromptVersions,
} from "../model/use-prompt-versions";
import { useUpdatePromptVersion } from "../model/use-update-prompt-version";

type EditorDraft = {
  versionId: string | null;
  content: string;
  savedContent: string;
  revision: number | null;
};

export function AgentPromptEditor({
  agentId,
  workspaceId,
  canManage,
  onDirtyChange,
  toolbar,
}: {
  agentId: string;
  workspaceId: string;
  canManage: boolean;
  onDirtyChange?: (dirty: boolean) => void;
  toolbar?:
    | ReactNode
    | ((version: PromptVersionRead | undefined, dirty: boolean) => ReactNode);
}) {
  const { t, i18n } = useTranslation("agents");
  const versionsQuery = usePromptVersions(workspaceId, agentId);
  const [selectedOverride, setSelectedOverride] = useState<
    string | null | undefined
  >(undefined);
  const [editorDraft, setEditorDraft] = useState<EditorDraft | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [discardTargetId, setDiscardTargetId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<"conflict" | "generic" | null>(
    null,
  );
  const [savedVersionNumber, setSavedVersionNumber] = useState<number | null>(
    null,
  );

  const hasUnsavedDraft =
    editorDraft !== null && editorDraft.content !== editorDraft.savedContent;

  useEffect(() => {
    onDirtyChange?.(hasUnsavedDraft);
  }, [hasUnsavedDraft, onDirtyChange]);
  const selectedVersionId =
    selectedOverride !== undefined
      ? selectedOverride
      : hasUnsavedDraft
        ? (editorDraft.versionId ?? null)
        : (versionsQuery.data?.[0]?.id ?? null);
  const versionQuery = usePromptVersion(
    workspaceId,
    agentId,
    selectedVersionId,
  );
  const savedVersion = versionQuery.data;
  const currentDraft =
    editorDraft?.versionId === selectedVersionId ? editorDraft : null;
  const content = currentDraft?.content ?? savedVersion?.content ?? "";
  const characterCount = Array.from(content).length;
  const selectedNumber =
    versionsQuery.data?.find((item) => item.id === selectedVersionId)
      ?.version_number ?? savedVersion?.version_number;
  const ready =
    versionsQuery.isSuccess &&
    selectedVersionId !== null &&
    versionQuery.isSuccess;
  const canSave = canManage && ready && hasUnsavedDraft && !saveDialogOpen;
  const createVersion = useCreatePromptVersion(workspaceId, agentId);
  const updateVersion = useUpdatePromptVersion(workspaceId, agentId);
  const saving = createVersion.isPending || updateVersion.isPending;

  function editContent(nextContent: string) {
    setSavedVersionNumber(null);
    setSaveError(null);
    if (nextContent === (savedVersion?.content ?? "")) {
      setEditorDraft(null);
      return;
    }
    setEditorDraft({
      versionId: selectedVersionId,
      content: nextContent,
      savedContent: currentDraft?.savedContent ?? savedVersion?.content ?? "",
      revision: currentDraft?.revision ?? savedVersion?.revision ?? null,
    });
  }

  function selectVersion(versionId: string) {
    if (versionId === selectedVersionId) return;
    if (hasUnsavedDraft) {
      setDiscardTargetId(versionId);
      return;
    }
    setSelectedOverride(versionId);
    setEditorDraft(null);
    setSaveError(null);
    setSavedVersionNumber(null);
  }

  async function saveVersion(mode: "current" | "new") {
    if (!canManage || !ready || !hasUnsavedDraft || saving) return;
    const expectedRevision = currentDraft?.revision;
    if (
      mode === "current" &&
      (!selectedVersionId ||
        expectedRevision === null ||
        expectedRevision === undefined)
    )
      return;

    setSaveError(null);
    try {
      const version =
        mode === "current" &&
        selectedVersionId &&
        expectedRevision !== null &&
        expectedRevision !== undefined
          ? await updateVersion.mutateAsync({
              versionId: selectedVersionId,
              content,
              expectedRevision,
            })
          : await createVersion.mutateAsync(content);
      setSelectedOverride(version.id);
      setEditorDraft(null);
      setSavedVersionNumber(version.version_number);
      setSaveDialogOpen(false);
    } catch (error) {
      setSaveError(
        isAxiosError(error) && error.response?.status === 409
          ? "conflict"
          : "generic",
      );
    }
  }

  function requestSave() {
    if (!canSave || saving) return;
    setSaveError(null);
    setSaveDialogOpen(true);
  }

  function confirmDiscard() {
    if (!discardTargetId) return;
    setSelectedOverride(discardTargetId);
    setEditorDraft(null);
    setSaveError(null);
    setSavedVersionNumber(null);
    setDiscardTargetId(null);
  }

  const dateFormatter = new Intl.DateTimeFormat(i18n.language, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <h2 className="text-base font-semibold">{t("detail.promptTitle")}</h2>

      {toolbar && (
        <div className="mt-4">
          {typeof toolbar === "function"
            ? toolbar(savedVersion, hasUnsavedDraft)
            : toolbar}
        </div>
      )}

      <div className="relative mt-4">
        <textarea
          aria-describedby="agent-prompt-character-count"
          aria-label={t("detail.promptTitle")}
          className="min-h-[320px] w-full resize-y rounded-xl border border-line bg-subtle px-4 py-3 pb-10 text-sm leading-6 text-ink outline-none placeholder:text-muted/70 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={!ready || saving}
          onChange={(event) => editContent(event.target.value)}
          placeholder={
            ready
              ? t("detail.promptPlaceholder")
              : versionsQuery.isPending || versionQuery.isPending
                ? t("detail.promptVersions.loading")
                : ""
          }
          readOnly={!canManage}
          value={content}
        />
        <span
          className="pointer-events-none absolute right-4 bottom-4 text-xs text-muted tabular-nums"
          id="agent-prompt-character-count"
        >
          <span className="sr-only">
            {t("detail.promptVersions.characterCountLabel")}
          </span>
          {characterCount}
        </span>
      </div>
      {versionsQuery.isError && (
        <div className="mt-3 flex flex-wrap items-center gap-3" role="alert">
          <p className="text-sm text-danger">
            {t("detail.promptVersions.listError")}
          </p>
          <Button
            onClick={() => void versionsQuery.refetch()}
            size="sm"
            variant="outline"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("retry")}
          </Button>
        </div>
      )}
      {versionsQuery.isSuccess && versionsQuery.data.length === 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-3" role="alert">
          <p className="text-sm text-danger">
            {t("detail.promptVersions.missingInitialVersion")}
          </p>
          <Button
            onClick={() => void versionsQuery.refetch()}
            size="sm"
            variant="outline"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("retry")}
          </Button>
        </div>
      )}
      {selectedVersionId && versionQuery.isError && (
        <div className="mt-3 flex flex-wrap items-center gap-3" role="alert">
          <p className="text-sm text-danger">
            {t("detail.promptVersions.versionError")}
          </p>
          <Button
            onClick={() => void versionQuery.refetch()}
            size="sm"
            variant="outline"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("retry")}
          </Button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <Button
              aria-label={
                selectedNumber === undefined
                  ? undefined
                  : t("detail.promptVersions.historySelectionLabel", {
                      number: selectedNumber,
                    })
              }
              disabled={!versionsQuery.data?.length || saving}
              size="sm"
              variant="outline"
            >
              <History aria-hidden="true" className="size-4" />
              {selectedNumber === undefined
                ? t("detail.promptVersions.historyLabel")
                : t("detail.promptVersions.version", {
                    number: selectedNumber,
                  })}
              <ChevronDown aria-hidden="true" className="size-4" />
            </Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="start"
              className="z-50 max-h-[min(320px,60dvh)] min-w-[260px] overflow-y-auto rounded-xl border border-line bg-surface p-1 text-sm text-ink shadow-xl"
              sideOffset={6}
            >
              {versionsQuery.data?.map((version) => {
                const date = new Date(version.updated_at);
                return (
                  <DropdownMenu.Item
                    aria-current={selectedVersionId === version.id || undefined}
                    className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 outline-none data-highlighted:bg-brand-soft data-highlighted:text-brand"
                    key={version.id}
                    onSelect={() => selectVersion(version.id)}
                  >
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-medium">
                        {t("detail.promptVersions.version", {
                          number: version.version_number,
                        })}
                      </span>
                      {!Number.isNaN(date.getTime()) && (
                        <time
                          className="text-xs text-muted tabular-nums"
                          dateTime={version.updated_at}
                        >
                          {dateFormatter.format(date)}
                        </time>
                      )}
                    </span>
                    {selectedVersionId === version.id && (
                      <Check aria-hidden="true" className="size-4 text-brand" />
                    )}
                  </DropdownMenu.Item>
                );
              })}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {canManage && (
          <div className="flex min-w-0 flex-wrap items-center justify-end gap-3">
            {savedVersionNumber !== null && (
              <p className="text-sm text-success-ink" role="status">
                {t("detail.promptVersions.saved", {
                  number: savedVersionNumber,
                })}
              </p>
            )}
            <Button disabled={!canSave || saving} onClick={requestSave}>
              <Save aria-hidden="true" className="size-4" />
              {t(
                saving
                  ? "detail.promptVersions.saving"
                  : "detail.promptVersions.save",
              )}
            </Button>
          </div>
        )}
      </div>
      {saveError && !saveDialogOpen && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {t(`detail.promptVersions.${saveError}Error`)}
        </p>
      )}

      <Dialog.Root
        onOpenChange={(open) => {
          if (!saving) setSaveDialogOpen(open);
        }}
        open={saveDialogOpen}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[540px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-surface p-5 text-ink shadow-xl outline-none sm:p-6">
            <Dialog.Close asChild>
              <button
                aria-label={t("detail.promptVersions.saveChoiceClose")}
                className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed"
                disabled={saving}
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </Dialog.Close>
            <Dialog.Title className="pr-8 text-lg font-semibold">
              {t("detail.promptVersions.saveChoiceTitle")}
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-6 text-muted">
              {t("detail.promptVersions.saveChoiceDescription", {
                number: selectedNumber ?? 1,
              })}
            </Dialog.Description>
            {saveError && (
              <p className="mt-4 text-sm text-danger" role="alert">
                {t(`detail.promptVersions.${saveError}Error`)}
              </p>
            )}
            <div className="mt-6 grid gap-2 min-[520px]:grid-cols-2 min-[520px]:gap-3">
              <Button
                className="min-h-12 min-w-0 w-full whitespace-normal text-center leading-5"
                disabled={saving || saveError === "conflict"}
                onClick={() => void saveVersion("current")}
                variant="outline"
              >
                {t("detail.promptVersions.updateCurrent")}
              </Button>
              <Button
                className="min-h-12 min-w-0 w-full whitespace-normal text-center leading-5"
                disabled={saving}
                onClick={() => void saveVersion("new")}
              >
                {t("detail.promptVersions.createNew")}
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root
        onOpenChange={(open) => !open && setDiscardTargetId(null)}
        open={discardTargetId !== null}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-32px)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-surface p-6 text-ink shadow-xl outline-none">
            <Dialog.Title className="text-lg font-semibold">
              {t("detail.promptVersions.discardTitle")}
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-6 text-muted">
              {t("detail.promptVersions.discardDescription")}
            </Dialog.Description>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <Button
                onClick={() => setDiscardTargetId(null)}
                variant="outline"
              >
                {t("cancel")}
              </Button>
              <Button onClick={confirmDiscard} variant="danger">
                {t("detail.promptVersions.discardConfirm")}
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
