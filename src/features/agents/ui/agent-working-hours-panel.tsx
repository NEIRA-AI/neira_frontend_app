import { Clock3, Settings2 } from "lucide-react";
import { useCallback, useId, useState } from "react";
import { useTranslation } from "react-i18next";

import { TimezoneSelect } from "@/features/workspaces";
import { isRevisionConflict } from "@/shared/api/revision-conflict";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { SideDrawer } from "@/shared/ui/side-drawer";

import type { AgentWorkingHoursRead } from "../api/agent-working-hours-api";
import { useAgentWorkingHours } from "../model/use-agent-working-hours";
import { useUpdateAgentWorkingHours } from "../model/use-update-agent-working-hours";
import { AgentReplySettingsToast } from "./agent-reply-settings-toast";

import {
  defaultWorkingHours,
  workingHoursDraft,
  scheduleValid,
} from "./working-hours-draft";
import type { WorkingHoursDraft } from "./working-hours-draft";
import { WorkingHoursWeek } from "./working-hours-week";
import { WorkingHoursSpecialDates } from "./working-hours-special-dates";

const appliedNotice = { kind: "success" } as const;

function WorkingHoursDrawer({
  value,
  agentId,
  workspaceId,
  canManage,
  onClose,
  onReload,
  onSaved,
}: {
  value: AgentWorkingHoursRead;
  agentId: string;
  workspaceId: string;
  canManage: boolean;
  onClose: () => void;
  onReload: () => Promise<AgentWorkingHoursRead>;
  onSaved: () => void;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  const [base, setBase] = useState(value);
  const [draft, setDraft] = useState(() => workingHoursDraft(value));
  const [reloading, setReloading] = useState(false);
  const [reloadFailed, setReloadFailed] = useState(false);
  const update = useUpdateAgentWorkingHours(workspaceId, agentId);
  const conflict =
    isRevisionConflict(update.error) || value.revision !== base.revision;
  const locked = !canManage || update.isPending || reloading || conflict;
  const dirty =
    JSON.stringify(draft) !== JSON.stringify(workingHoursDraft(base));
  const valid = scheduleValid(draft);
  function change(next: WorkingHoursDraft) {
    setDraft(next);
    if (update.isError && !conflict) update.reset();
  }
  return (
    <SideDrawer
      busy={update.isPending || reloading}
      className="sm:max-w-[640px]"
      closeLabel={t("workingHours.close")}
      icon={
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          <Clock3 aria-hidden="true" className="size-5" />
        </span>
      }
      onClose={onClose}
      title={t("workingHours.title")}
      footer={
        <div>
          {(update.isError || conflict || reloadFailed) && (
            <div className="mb-4 text-sm leading-5 text-danger" role="alert">
              <p>
                {t(
                  reloadFailed
                    ? "workingHours.loadError"
                    : conflict
                      ? "workingHours.conflict"
                      : "workingHours.saveError",
                )}
              </p>
              {conflict && (
                <Button
                  className="mt-2"
                  disabled={reloading}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setReloading(true);
                    setReloadFailed(false);
                    void onReload()
                      .then((current) => {
                        setBase(current);
                        setDraft(workingHoursDraft(current));
                        update.reset();
                      })
                      .catch(() => setReloadFailed(true))
                      .finally(() => setReloading(false));
                  }}
                >
                  {t("workingHours.reload")}
                </Button>
              )}
            </div>
          )}
          {canManage && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                disabled={
                  locked ||
                  JSON.stringify(draft) ===
                    JSON.stringify(defaultWorkingHours())
                }
                variant="ghost"
                onClick={() => change(defaultWorkingHours())}
              >
                {t("workingHours.reset")}
              </Button>
              <Button
                disabled={locked || !dirty || !valid}
                form={`${id}-form`}
                type="submit"
              >
                {t(
                  update.isPending
                    ? "workingHours.saving"
                    : "workingHours.save",
                )}
              </Button>
            </div>
          )}
        </div>
      }
    >
      <form
        id={`${id}-form`}
        className="space-y-7"
        onSubmit={(event) => {
          event.preventDefault();
          if (locked || !dirty || !valid) return;
          void update
            .mutateAsync({ ...draft, expected_revision: base.revision })
            .then(onSaved)
            .catch(() => undefined);
        }}
      >
        <section className="grid items-center gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,360px)] sm:gap-4">
          <h3 className="text-sm font-semibold">
            {t("workingHours.timezone")}
          </h3>
          <div className="min-w-0">
            <TimezoneSelect
              ariaLabel={t("workingHours.timezone")}
              className="min-h-10"
              disabled={locked}
              timezone={draft.timezone ?? base.workspace_timezone}
              onValueChange={(timezone) => change({ ...draft, timezone })}
            />
          </div>
        </section>
        <WorkingHoursWeek
          value={draft.weekly_schedule}
          disabled={locked}
          onChange={(weekly_schedule) => change({ ...draft, weekly_schedule })}
        />
        <div className="border-t border-line pt-6">
          <WorkingHoursSpecialDates
            key={base.revision}
            value={draft.special_dates}
            disabled={locked}
            onChange={(special_dates) => change({ ...draft, special_dates })}
          />
        </div>
      </form>
    </SideDrawer>
  );
}

export function AgentWorkingHoursPanel({
  agentId,
  workspaceId,
  canManage,
}: {
  agentId: string;
  workspaceId: string;
  canManage: boolean;
}) {
  const { t } = useTranslation("agents");
  const settings = useAgentWorkingHours(workspaceId, agentId);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const dismiss = useCallback(() => setSaved(false), []);
  const value = settings.data;
  const personal =
    value &&
    Boolean(
      value.timezone ||
      value.special_dates?.length ||
      value.weekly_schedule?.some((day) => day.mode !== "all_day"),
    );
  return (
    <section aria-label={t("workingHours.title")} className="py-5 sm:py-6">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="min-w-0 basis-full text-sm font-semibold sm:flex-1">
          {t("workingHours.title")}
        </h2>
        {value && (
          <Badge tone="neutral">
            {t(personal ? "workingHours.personal" : "workingHours.system")}
          </Badge>
        )}
        <Button
          className="ml-auto"
          disabled={!value || settings.isPending || settings.isError}
          onClick={() => setOpen(true)}
          size="sm"
          variant="outline"
        >
          <Settings2 aria-hidden="true" className="size-4" />
          {t(canManage ? "workingHours.configure" : "workingHours.view")}
        </Button>
      </div>
      {settings.isPending && (
        <p className="mt-3 text-sm text-muted-strong" role="status">
          {t("workingHours.loading")}
        </p>
      )}
      {settings.isError && (
        <div className="mt-3 text-sm text-danger" role="alert">
          {t("workingHours.loadError")}
          <Button
            className="ml-2"
            onClick={() => void settings.refetch()}
            size="sm"
            variant="ghost"
          >
            {t("retry")}
          </Button>
        </div>
      )}
      {open && value && (
        <WorkingHoursDrawer
          agentId={agentId}
          canManage={canManage}
          onClose={() => setOpen(false)}
          onReload={async () => {
            const result = await settings.refetch();
            if (!result.isSuccess) throw result.error;
            return result.data;
          }}
          onSaved={() => {
            setOpen(false);
            setSaved(true);
          }}
          value={value}
          workspaceId={workspaceId}
        />
      )}
      {saved && (
        <AgentReplySettingsToast
          message={t("workingHours.applied")}
          notice={appliedNotice}
          onDismiss={dismiss}
        />
      )}
    </section>
  );
}
