import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { isRevisionConflict } from "@/shared/api/revision-conflict";
import { Button } from "@/shared/ui/button";
import type { AgentReplySettingsRead } from "../api/agent-reply-settings-api";
import { useAgentReplySettings } from "../model/use-agent-reply-settings";
import { useUpdateAgentReplySettings } from "../model/use-update-agent-reply-settings";
import { bufferingDraft, bufferingValue } from "./message-buffering";
import { MessageBufferingFields } from "./message-buffering-fields";
import {
  AgentReplySettingsToast,
  type ReplySettingsNotice,
} from "./agent-reply-settings-toast";

function ReplySettingsForm({
  value,
  agentId,
  workspaceId,
  canManage,
  onReload,
}: {
  value: AgentReplySettingsRead;
  agentId: string;
  workspaceId: string;
  canManage: boolean;
  onReload: () => Promise<AgentReplySettingsRead>;
}) {
  const { t } = useTranslation("agents");
  const update = useUpdateAgentReplySettings(workspaceId, agentId);
  const [base, setBase] = useState(value);
  const [draft, setDraft] = useState(() => bufferingDraft(value));
  const [operation, setOperation] = useState<"toggle" | "intervals" | null>(
    null,
  );
  const [reloading, setReloading] = useState(false);
  const [reloadFailed, setReloadFailed] = useState(false);
  const [notice, setNotice] = useState<ReplySettingsNotice | null>(null);
  const dismissNotice = useCallback(() => setNotice(null), []);
  const formRef = useRef<HTMLFormElement>(null);
  const restoreFocus = useRef<"switch" | "interval" | null>(null);
  const conflict =
    (update.isError && isRevisionConflict(update.error)) ||
    value.revision !== base.revision;
  const parsed = bufferingValue(draft);
  const savedDraft = bufferingDraft(base);
  const changed =
    draft.wait !== savedDraft.wait || draft.maximum !== savedDraft.maximum;
  const locked = !canManage || update.isPending || reloading || conflict;
  useLayoutEffect(() => {
    if (restoreFocus.current && !reloading && !conflict && !update.isPending) {
      const selector =
        restoreFocus.current === "interval"
          ? 'input[type="number"]:not(:disabled)'
          : '[role="switch"]';
      const form = formRef.current;
      (
        form?.querySelector<HTMLElement>(selector) ??
        form?.querySelector<HTMLElement>("button[aria-expanded]")
      )?.focus();
      restoreFocus.current = null;
    }
  }, [reloading, conflict, update.isPending, changed]);
  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (locked || !changed || !parsed) return;
        setNotice(null);
        setOperation("intervals");
        const restoreAfterSave =
          event.nativeEvent instanceof SubmitEvent &&
          document.activeElement === event.nativeEvent.submitter;
        void update
          .mutateAsync({
            ...parsed,
            message_buffering_enabled: base.message_buffering_enabled,
            expected_revision: base.revision,
          })
          .then((saved) => {
            setBase(saved);
            setDraft(bufferingDraft(saved));
            setNotice({ kind: "success" });
            if (restoreAfterSave) restoreFocus.current = "interval";
          })
          .catch(() => setNotice({ kind: "error" }));
      }}
    >
      <MessageBufferingFields
        value={draft}
        disabled={locked}
        actions={
          canManage && changed ? (
            <Button
              aria-disabled={locked || !parsed}
              className="ml-auto min-h-10 shrink-0 shadow-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
              size="sm"
              type="submit"
            >
              {t(
                update.isPending && operation === "intervals"
                  ? "replySettings.saving"
                  : "replySettings.save",
              )}
            </Button>
          ) : null
        }
        onChange={(next) => {
          setDraft(next);
          if (next.enabled !== draft.enabled) {
            setNotice(null);
            setOperation("toggle");
            void update
              .mutateAsync({
                message_buffering_enabled: next.enabled,
                buffering_wait_seconds: base.buffering_wait_seconds,
                buffering_max_seconds: base.buffering_max_seconds,
                expected_revision: base.revision,
              })
              .then((saved) => {
                setBase(saved);
                setDraft((current) => ({
                  ...current,
                  enabled: saved.message_buffering_enabled,
                }));
                setNotice({ kind: "success" });
              })
              .catch(() => {
                setDraft((current) => ({
                  ...current,
                  enabled: base.message_buffering_enabled,
                }));
                setNotice({ kind: "error" });
              });
            return;
          }
          if (update.isError && !conflict) update.reset();
        }}
      />
      <p aria-live="polite" className="sr-only">
        {update.isPending
          ? t("replySettings.saving")
          : changed
            ? t("replySettings.unsaved")
            : null}
      </p>
      {(conflict || reloadFailed) && (
        <div className="mt-3" role="alert">
          <p className="text-sm leading-6 text-danger">
            {t(
              reloadFailed
                ? "replySettings.loadError"
                : "replySettings.conflict",
            )}
          </p>
          {conflict && (
            <Button
              className="mt-3"
              size="sm"
              variant="outline"
              disabled={reloading}
              onClick={() => {
                setReloading(true);
                setReloadFailed(false);
                void onReload()
                  .then((current) => {
                    setBase(current);
                    setDraft(bufferingDraft(current));
                    update.reset();
                    restoreFocus.current = "switch";
                  })
                  .catch(() => setReloadFailed(true))
                  .finally(() => setReloading(false));
              }}
            >
              {t(reloading ? "replySettings.loading" : "replySettings.reload")}
            </Button>
          )}
        </div>
      )}
      {notice && (
        <AgentReplySettingsToast notice={notice} onDismiss={dismissNotice} />
      )}
    </form>
  );
}

export function AgentReplySettingsPanel({
  agentId,
  workspaceId,
  canManage,
}: {
  agentId: string;
  workspaceId: string;
  canManage: boolean;
}) {
  const { t } = useTranslation("agents");
  const settings = useAgentReplySettings(workspaceId, agentId);
  return (
    <section
      aria-label={t("replySettings.buffering")}
      className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      {settings.isPending ? (
        <p className="mt-5 text-sm text-muted-strong" role="status">
          {t("replySettings.loading")}
        </p>
      ) : settings.isError ? (
        <div className="mt-5" role="alert">
          <p className="text-sm text-danger">{t("replySettings.loadError")}</p>
          <Button
            className="mt-3"
            onClick={() => void settings.refetch()}
            size="sm"
            variant="outline"
          >
            {t("retry")}
          </Button>
        </div>
      ) : (
        settings.data && (
          <ReplySettingsForm
            value={settings.data}
            agentId={agentId}
            workspaceId={workspaceId}
            canManage={canManage}
            onReload={async () => {
              const result = await settings.refetch();
              if (!result.isSuccess) throw result.error;
              return result.data;
            }}
          />
        )
      )}
    </section>
  );
}
