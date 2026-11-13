import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

export function StatusEditorFooter({
  dirty,
  disabled,
  busy = false,
  preview = false,
  saved = false,
  onCancel,
}: {
  dirty: boolean;
  disabled?: boolean;
  busy?: boolean;
  preview?: boolean;
  saved?: boolean;
  onCancel: () => void;
}) {
  const { t } = useTranslation("funnels");
  const status = preview
    ? t("statusPreviewOnly")
    : saved
      ? t("statusSaved")
      : dirty
        ? t("statusUnsaved")
        : "";
  return (
    <footer
      className={cn(
        "flex flex-wrap items-center justify-end gap-x-4 gap-y-3 border-t border-line px-4 py-4 sm:px-6",
        preview &&
          "rounded-b-2xl bg-surface @min-[570px]/stage:sticky @min-[570px]/stage:bottom-0 @min-[570px]/stage:z-10",
      )}
    >
      <p className="mr-auto text-xs leading-5 text-ink-70" role="status">
        {status}
      </p>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button disabled={!dirty || busy} onClick={onCancel} variant="outline">
          {t("cancel")}
        </Button>
        <Button
          disabled={preview || disabled || !dirty || busy}
          type={preview ? "button" : "submit"}
        >
          {busy ? t("statusSaving") : t("save")}
        </Button>
      </div>
    </footer>
  );
}
