import { ArrowDownToLine, CircleDot } from "lucide-react";
import { useId, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import type { StatusRead, UpdateStatusInput } from "../api/funnels-api";
import { StatusColorPicker } from "./status-color-picker";
import { StatusEditorFooter } from "./status-editor-footer";

const textareaClassName =
  "block w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-6 text-ink outline-none placeholder:text-ink-70 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:opacity-60";

export function StatusGeneralForm({
  status,
  draft,
  dirty,
  busy,
  saving,
  saved,
  error,
  onChange,
  onCancel,
  onSave,
  onMakeEntry,
}: {
  status: StatusRead;
  draft: UpdateStatusInput;
  dirty: boolean;
  busy: boolean;
  saving: boolean;
  saved: boolean;
  error: boolean;
  onChange: (patch: UpdateStatusInput) => void;
  onCancel: () => void;
  onSave: () => void;
  onMakeEntry: () => void;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const name = draft.name ?? status.name;
  const description = draft.description ?? status.description ?? "";
  const instructions =
    draft.classification_instructions ??
    status.classification_instructions ??
    "";
  const color = draft.color ?? status.color;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim() && dirty && !busy) onSave();
  }

  return (
    <form onSubmit={submit}>
      <div className="grid gap-5 px-4 py-5 sm:px-6">
        <div className="grid gap-2">
          <label className="text-sm font-semibold" htmlFor={`${id}-name`}>
            {t("name")}
          </label>
          <Input
            disabled={busy}
            id={`${id}-name`}
            maxLength={120}
            onChange={(event) => onChange({ name: event.target.value })}
            required
            value={name}
          />
        </div>
        <div className="grid gap-2">
          <label
            className="flex items-baseline justify-between gap-3 text-sm font-semibold"
            htmlFor={`${id}-description`}
          >
            {t("statusDescription")}
            <span className="shrink-0 text-xs font-normal text-ink-70 tabular-nums">
              {description.length} / 1000
            </span>
          </label>
          <textarea
            className={textareaClassName}
            disabled={busy}
            id={`${id}-description`}
            maxLength={1000}
            onChange={(event) => onChange({ description: event.target.value })}
            placeholder={t("statusDescriptionPlaceholder")}
            rows={4}
            value={description}
          />
        </div>
        <div className="grid gap-2">
          <label
            className="flex items-baseline justify-between gap-3 text-sm font-semibold"
            htmlFor={`${id}-classification`}
          >
            {t("classificationInstructions")}
            <span className="shrink-0 text-xs font-normal text-ink-70 tabular-nums">
              {instructions.length} / 2000
            </span>
          </label>
          <textarea
            aria-describedby={`${id}-hint`}
            className={textareaClassName}
            disabled={busy}
            id={`${id}-classification`}
            maxLength={2000}
            onChange={(event) =>
              onChange({ classification_instructions: event.target.value })
            }
            placeholder={t("classificationPlaceholder")}
            rows={3}
            value={instructions}
          />
          <p className="text-xs leading-5 text-ink-70" id={`${id}-hint`}>
            {t("classificationHint")}
          </p>
        </div>
        <div className="grid gap-4 border-t border-line pt-5">
          <StatusColorPicker
            disabled={busy}
            name={`${id}-color`}
            onChange={(value) => onChange({ color: value })}
            value={color}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{t("entryStatusTitle")}</p>
              <p className="mt-1 max-w-prose text-xs leading-5 text-ink-70">
                {t(status.is_entry ? "entryHelp" : "makeEntryHelp")}
              </p>
            </div>
            {status.is_entry ? (
              <Badge tone="brandSoft">
                <CircleDot aria-hidden="true" className="size-3.5" />
                {t("entry")}
              </Badge>
            ) : (
              <Button
                disabled={busy}
                onClick={onMakeEntry}
                size="sm"
                variant="outline"
              >
                <ArrowDownToLine aria-hidden="true" className="size-4" />
                {t("makeEntry")}
              </Button>
            )}
          </div>
        </div>
        {error && (
          <p className="text-sm text-danger" role="alert">
            {t("actionError")}
          </p>
        )}
      </div>
      <StatusEditorFooter
        busy={saving}
        dirty={dirty}
        disabled={busy || !name.trim()}
        onCancel={onCancel}
        saved={saved}
      />
    </form>
  );
}
