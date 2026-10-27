import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  Expand,
  History,
  Redo2,
  Save,
  Undo2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select } from "@/shared/ui/select";

import type { PreviewVariable } from "./agent-editor";

function DialogSurface({ children }: { children: ReactNode }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]" />
      {children}
    </Dialog.Portal>
  );
}

export function ExitWithoutSavingDialog({
  open,
  onClose,
  onExit,
}: {
  open: boolean;
  onClose: () => void;
  onExit: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  return (
    <Dialog.Root open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogSurface>
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl outline-none">
          <Dialog.Close
            className="absolute top-4 right-4 rounded-md text-muted hover:text-ink"
            aria-label={t("editorDialogs.close")}
          >
            <X aria-hidden="true" className="size-4" />
          </Dialog.Close>
          <Dialog.Title className="pr-7 text-lg font-semibold">
            {t("editorDialogs.unsavedTitle")}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted">
            {t("editorDialogs.unsavedDescription")}
          </Dialog.Description>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              {t("editorDialogs.back")}
            </Button>
            <Button variant="danger" onClick={onExit}>
              {t("editorDialogs.exit")}
            </Button>
          </div>
        </Dialog.Content>
      </DialogSurface>
    </Dialog.Root>
  );
}

export function VariableDialog({
  open,
  variable,
  onClose,
  onSave,
}: {
  open: boolean;
  variable: PreviewVariable | null;
  onClose: () => void;
  onSave: (variable: PreviewVariable) => void;
}) {
  const { t } = useTranslation("agentsPreview");
  const [name, setName] = useState(variable?.name || "");
  const [type, setType] = useState<PreviewVariable["type"]>(
    variable?.type || "text",
  );
  const [value, setValue] = useState(variable?.value || "");

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogSurface>
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(460px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl outline-none">
          <Dialog.Title className="text-lg font-semibold">
            {variable
              ? t("editorDialogs.editVariable")
              : t("editorDialogs.addVariable")}
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-muted">
            {t("editorDialogs.variableDescription")}
          </Dialog.Description>
          <form
            className="mt-5 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const trimmed = name.trim().replace(/[^A-Za-z0-9_]/g, "_");
              if (!trimmed) return;
              onSave({
                id: variable?.id || crypto.randomUUID(),
                name: trimmed,
                type,
                value: value.trim(),
              });
            }}
          >
            <label className="block text-sm font-medium">
              {t("editorDialogs.name")}
              <Input
                className="mt-2"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t("editorDialogs.namePlaceholder")}
                required
              />
            </label>
            <label className="block text-sm font-medium">
              {t("editorDialogs.type")}
              <span className="mt-2 block">
                <Select
                  ariaLabel={t("editorDialogs.typeLabel")}
                  value={type}
                  onValueChange={(next) =>
                    setType(next as PreviewVariable["type"])
                  }
                  options={[
                    { value: "text", label: t("editorDialogs.text") },
                    { value: "number", label: t("editorDialogs.number") },
                  ]}
                />
              </span>
            </label>
            <label className="block text-sm font-medium">
              {t("editorDialogs.value")}
              <Input
                className="mt-2"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={t("editorDialogs.valuePlaceholder")}
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={onClose}>
                {t("editorDialogs.cancel")}
              </Button>
              <Button type="submit">{t("editorDialogs.save")}</Button>
            </div>
          </form>
        </Dialog.Content>
      </DialogSurface>
    </Dialog.Root>
  );
}

export function FullscreenPromptEditor({
  open,
  prompt,
  onPromptChange,
  onClose,
  onSave,
  onTest,
}: {
  open: boolean;
  prompt: string;
  onPromptChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
  onTest: () => void;
}) {
  const { t } = useTranslation("agentsPreview");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const undoStack = useRef<string[]>([]);
  const redoStack = useRef<string[]>([]);
  const [toolbarMenu, setToolbarMenu] = useState<
    "variables" | "functions" | "history" | "actions" | null
  >(null);

  useEffect(() => {
    if (open) {
      undoStack.current = [];
      redoStack.current = [];
    }
  }, [open]);

  const changeWithHistory = (next: string) => {
    if (next === prompt) return;
    undoStack.current.push(prompt);
    redoStack.current = [];
    onPromptChange(next);
  };

  const undo = () => {
    const previous = undoStack.current.pop();
    if (previous === undefined) return;
    redoStack.current.push(prompt);
    onPromptChange(previous);
  };

  const redo = () => {
    const next = redoStack.current.pop();
    if (next === undefined) return;
    undoStack.current.push(prompt);
    onPromptChange(next);
  };

  const insertText = (text: string) => {
    const input = textareaRef.current;
    if (!input) return;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    changeWithHistory(`${prompt.slice(0, start)}${text}${prompt.slice(end)}`);
    setToolbarMenu(null);
    window.setTimeout(() => {
      input.focus();
      input.setSelectionRange(start + text.length, start + text.length);
    }, 0);
  };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogSurface>
        <Dialog.Content className="fixed inset-3 z-50 flex flex-col overflow-hidden rounded-2xl border border-line bg-page text-ink shadow-2xl outline-none sm:inset-8 lg:inset-[4vh_4vw]">
          <Dialog.Title className="sr-only">
            {t("editorDialogs.fullEditor")}
          </Dialog.Title>
          <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                className="rounded-lg bg-subtle p-2 text-muted hover:text-ink"
                aria-label={t("editorDialogs.backToAgent")}
                onClick={onClose}
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                className="rounded-lg bg-subtle p-2 text-muted hover:text-ink"
                aria-label={t("editorDialogs.undo")}
                onClick={undo}
              >
                <Undo2 aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                className="rounded-lg bg-subtle p-2 text-muted hover:text-ink"
                aria-label={t("editorDialogs.redo")}
                onClick={redo}
              >
                <Redo2 aria-hidden="true" className="size-4" />
              </button>
              {(["variables", "functions", "history", "actions"] as const).map(
                (item) => (
                  <div key={item} className="relative">
                    <button
                      type="button"
                      className="inline-flex min-h-8 items-center gap-1 rounded-lg bg-subtle px-2 text-xs text-ink hover:bg-brand-soft"
                      aria-expanded={toolbarMenu === item}
                      onClick={() =>
                        setToolbarMenu((current) =>
                          current === item ? null : item,
                        )
                      }
                    >
                      {item === "variables" && <span>⌘</span>}
                      {item === "functions" && <span>{"{}"}</span>}
                      {item === "history" && (
                        <History aria-hidden="true" className="size-3" />
                      )}
                      {item === "actions" && <span>ϟ</span>}
                      {t(`editorDialogs.${item}`)}
                    </button>
                    {toolbarMenu === item && (
                      <div className="absolute top-full left-0 z-10 mt-2 w-48 rounded-xl border border-line bg-surface p-1 shadow-xl">
                        {(item === "variables"
                          ? ["{{username}}", "{{currentdate}}"]
                          : item === "functions"
                            ? ["{{format_date}}", "{{lookup}}"]
                            : item === "history"
                              ? [
                                  t("editorDialogs.versionOne"),
                                  t("editorDialogs.versionTwo"),
                                ]
                              : [
                                  t("editorDialogs.handoff"),
                                  t("editorDialogs.assignStatus"),
                                ]
                        ).map((option) => (
                          <button
                            key={option}
                            type="button"
                            className="block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-subtle"
                            onClick={() => insertText(option)}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ),
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <Button size="sm" variant="ghost" onClick={onTest}>
                ▷{" "}
                <span className="hidden sm:inline">
                  {t("editorDialogs.testAgent")}
                </span>
              </Button>
              <button
                type="button"
                className="rounded-lg bg-subtle p-2 text-muted hover:text-ink"
                aria-label={t("editorDialogs.collapseEditor")}
                onClick={onClose}
              >
                <Expand aria-hidden="true" className="size-4" />
              </button>
              <Button size="sm" variant="outline" onClick={onSave}>
                <Save aria-hidden="true" className="size-3.5" />
                {t("editorDialogs.save")}
              </Button>
            </div>
          </div>
          <div className="min-h-0 flex-1 p-4 sm:p-8">
            <textarea
              ref={textareaRef}
              autoFocus
              aria-label={t("editorDialogs.promptText")}
              className="h-full w-full resize-none bg-transparent text-sm leading-6 text-ink outline-none placeholder:text-muted"
              value={prompt}
              onChange={(event) => changeWithHistory(event.target.value)}
              placeholder={t("editorDialogs.promptPlaceholder")}
            />
          </div>
          <div className="border-t border-line px-4 py-2 text-right text-[11px] text-muted">
            {t("editorDialogs.characterCount", { count: prompt.length })}
          </div>
        </Dialog.Content>
      </DialogSurface>
    </Dialog.Root>
  );
}
