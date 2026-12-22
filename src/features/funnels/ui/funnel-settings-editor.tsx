import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ArrowLeft, Ellipsis, Pencil, Trash2 } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import {
  Link,
  matchPath,
  useBeforeUnload,
  useBlocker,
  useNavigate,
} from "react-router";

import {
  FUNNEL_STATUS_SECTIONS,
  ROUTES,
  funnelBoardPath,
  funnelSettingsPath,
  funnelStatusPath,
  type FunnelStatusSection,
} from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type {
  CreateStatusInput,
  FunnelRead,
  StatusRead,
  UpdateStatusInput,
} from "../api/funnels-api";
import { useAmoCrmRule } from "../model/use-amocrm-rule";
import { useCreateStatus } from "../model/use-create-status";
import { useMakeEntryStatus } from "../model/use-make-entry-status";
import { useReorderStatuses } from "../model/use-reorder-statuses";
import { useStatusHandoff } from "../model/use-status-handoff";
import { useStatusFollowUp } from "../model/use-status-follow-up";
import { useUpdateFunnel } from "../model/use-update-funnel";
import { useUpdateStatus } from "../model/use-update-status";
import { DeleteStatusDialog } from "./delete-status-dialog";
import { FunnelDialog } from "./funnel-dialog";
import { FunnelStatusList } from "./funnel-status-list";
import { StatusAmoCrmForm } from "./status-amocrm-form";
import { StatusFollowUpForm } from "./status-follow-up-form";
import { StatusGeneralForm } from "./status-general-form";
import { StatusHandoffForm } from "./status-handoff-form";

const sectionLabels = {
  general: "statusGeneralTab",
  "follow-up": "statusFollowUpTab",
  handoff: "statusHandoffTab",
  amocrm: "amocrm.tab",
} as const satisfies Record<FunnelStatusSection, string>;

const editableStatusFields = [
  "name",
  "description",
  "classification_instructions",
  "color",
] as const satisfies readonly (keyof UpdateStatusInput)[];

export function FunnelSettingsEditor({
  canConfigureAmoCrm,
  funnel,
  status,
  section,
  workspaceId,
  workspaceTimezone,
}: {
  canConfigureAmoCrm: boolean;
  funnel: FunnelRead;
  status: StatusRead;
  section: FunnelStatusSection;
  workspaceId: string;
  workspaceTimezone: string;
}) {
  const { t } = useTranslation("funnels");
  const navigate = useNavigate();
  const nameFieldId = useId();
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [statusDraft, setStatusDraft] = useState<{
    id: string;
    fields: UpdateStatusInput;
  }>();
  const [deleteStatusId, setDeleteStatusId] = useState<string | null>(null);
  const removedStatusId = useRef<string | null>(null);
  const rename = useUpdateFunnel(workspaceId);
  const saveStatus = useUpdateStatus(workspaceId);
  const create = useCreateStatus(workspaceId);
  const reorder = useReorderStatuses(workspaceId);
  const makeEntry = useMakeEntryStatus(workspaceId);
  const handoff = useStatusHandoff({
    active: section === "handoff",
    funnelId: funnel.id,
    statusId: status.id,
    workspaceId,
  });
  const followUp = useStatusFollowUp({
    active: section === "follow-up",
    funnelId: funnel.id,
    statusId: status.id,
    workspaceId,
  });
  const crm = useAmoCrmRule({
    active: section === "amocrm" && canConfigureAmoCrm,
    funnelId: funnel.id,
    isEntry: status.is_entry,
    statusId: status.id,
    workspaceId,
  });
  const busy =
    saveStatus.isPending ||
    create.isPending ||
    reorder.isPending ||
    makeEntry.isPending;
  const nameDirty = nameDraft !== null && nameDraft !== funnel.name;
  const draft = statusDraft?.id === status.id ? statusDraft.fields : {};
  const statusDirty = editableStatusFields.some(
    (field) =>
      draft[field] !== undefined && draft[field] !== (status[field] ?? ""),
  );
  const settingsPath = funnelSettingsPath(funnel.id);
  const canDelete = !status.is_entry && funnel.statuses.length > 1;

  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    if (currentLocation.pathname === nextLocation.pathname) return false;
    const next = matchPath(ROUTES.FUNNEL_STATUS, nextLocation.pathname)?.params;
    const sameFunnel =
      next?.funnelId === funnel.id || nextLocation.pathname === settingsPath;
    const sameStatus =
      sameFunnel && (next?.statusId ?? funnel.statuses[0]?.id) === status.id;
    return (
      (nameDirty && !sameFunnel) ||
      ((statusDirty || handoff.dirty || followUp.dirty || crm.dirty) &&
        !sameStatus &&
        removedStatusId.current !== status.id)
    );
  });
  useBeforeUnload((event) => {
    if (
      nameDirty ||
      statusDirty ||
      handoff.dirty ||
      followUp.dirty ||
      crm.dirty
    )
      event.preventDefault();
  });

  async function saveFunnelName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = nameDraft?.trim();
    if (!name || rename.isPending) return;
    if (name === funnel.name) {
      setNameDraft(null);
      return;
    }
    try {
      await rename.mutateAsync({ id: funnel.id, name });
      setNameDraft(null);
    } catch {
      // The request error is displayed in the form.
    }
  }

  async function saveGeneralSettings() {
    if (busy) return;
    const fields = Object.fromEntries(
      editableStatusFields.flatMap((field) => {
        const value = draft[field]?.trim();
        return value !== undefined && value !== (status[field] ?? "")
          ? [[field, value]]
          : [];
      }),
    ) as UpdateStatusInput;
    if (Object.keys(fields).length === 0) {
      setStatusDraft(undefined);
      return;
    }
    try {
      await saveStatus.mutateAsync({
        funnelId: funnel.id,
        statusId: status.id,
        ...fields,
      });
      setStatusDraft(undefined);
    } catch {
      // The request error is displayed in the form.
    }
  }

  async function addStatus(
    values: Pick<CreateStatusInput, "name" | "classification_instructions">,
  ) {
    if (busy) return false;
    try {
      await create.mutateAsync({
        funnelId: funnel.id,
        color: "violet",
        ...values,
      });
      return true;
    } catch {
      return false;
    }
  }

  return (
    <div className="min-w-0 bg-page text-ink">
      <header className="border-b border-line px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-20 items-center gap-3 py-4">
          <Button asChild className="size-10 shrink-0 p-0" variant="ghost">
            <Link
              aria-label={t("backToFunnels")}
              to={funnelBoardPath(funnel.id)}
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </Link>
          </Button>
          <h1 className="min-w-0 flex-1 text-xl font-bold wrap-anywhere sm:text-2xl">
            {funnel.name}
          </h1>
          {nameDraft === null && (
            <Button
              aria-label={t("renameFunnel")}
              className="shrink-0 px-2.5 sm:px-3"
              onClick={() => {
                rename.reset();
                setNameDraft(funnel.name);
              }}
              size="sm"
              variant="outline"
            >
              <Pencil aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">{t("renameFunnel")}</span>
            </Button>
          )}
        </div>
      </header>

      <div className="@container mx-auto w-full max-w-[96rem] px-4 py-5 sm:px-6 lg:px-8">
        {nameDraft !== null && (
          <Card className="mb-4 p-4">
            <form onSubmit={(event) => void saveFunnelName(event)}>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor={nameFieldId}
              >
                {t("funnelNamePlaceholder")}
              </label>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <Input
                  autoFocus
                  className="min-h-10 min-w-48 flex-1"
                  disabled={rename.isPending}
                  id={nameFieldId}
                  maxLength={120}
                  onChange={(event) => setNameDraft(event.target.value)}
                  required
                  value={nameDraft}
                />
                <Button
                  disabled={rename.isPending}
                  onClick={() => setNameDraft(null)}
                  variant="outline"
                >
                  {t("cancel")}
                </Button>
                <Button
                  disabled={!nameDirty || !nameDraft.trim() || rename.isPending}
                  type="submit"
                >
                  {rename.isPending ? t("statusSaving") : t("save")}
                </Button>
              </div>
              {rename.isError && (
                <p className="mt-3 text-sm text-danger" role="alert">
                  {t("actionError")}
                </p>
              )}
            </form>
          </Card>
        )}
        {(reorder.isError || makeEntry.isError) && (
          <p
            className="mb-4 rounded-xl bg-danger-soft px-4 py-3 text-sm text-danger"
            role="alert"
          >
            {t(reorder.isError ? "reorderError" : "actionError")}
          </p>
        )}

        <div className="grid items-start gap-4 @min-[760px]:grid-cols-[17rem_minmax(0,1fr)] @min-[760px]:gap-5">
          <FunnelStatusList
            activeStatus={status}
            busy={busy}
            funnelId={funnel.id}
            onCreate={addStatus}
            onReorder={(statusIds) => {
              makeEntry.reset();
              reorder.mutate({ funnelId: funnel.id, statusIds });
            }}
            section={section}
            statuses={funnel.statuses}
          />
          <Card className="@container/stage min-w-0" key={status.id}>
            <div className="flex items-center gap-3 px-4 py-4 sm:px-6 sm:py-5">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-fill text-base font-semibold text-on-brand sm:size-11"
              >
                {status.position + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-ink-70">
                  {t("statusPosition", {
                    position: status.position + 1,
                    count: funnel.statuses.length,
                  })}
                </p>
                <h2 className="mt-0.5 text-lg leading-snug font-semibold wrap-anywhere sm:text-xl">
                  {status.name}
                </h2>
              </div>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <Button
                    aria-label={t("statusActions")}
                    className="size-9 shrink-0 p-0"
                    disabled={busy}
                    size="sm"
                    variant="outline"
                  >
                    <Ellipsis aria-hidden="true" className="size-5" />
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    align="end"
                    className="z-40 rounded-xl border border-line bg-surface p-1 text-sm shadow-lg"
                    sideOffset={6}
                  >
                    <DropdownMenu.Item
                      className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-danger outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-danger-soft"
                      disabled={!canDelete}
                      onSelect={() => setDeleteStatusId(status.id)}
                      title={
                        !canDelete
                          ? t(
                              status.is_entry
                                ? "cannotDeleteEntry"
                                : "minStatus",
                            )
                          : undefined
                      }
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                      {t("deleteStatus")}
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
            <nav
              aria-label={t("statusSections")}
              className="flex gap-4 overflow-x-auto border-b border-line px-4 sm:gap-6 sm:px-6"
            >
              {FUNNEL_STATUS_SECTIONS.map((item) => (
                <Link
                  aria-current={item === section ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center border-b-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand",
                    item === section
                      ? "border-brand text-brand-strong"
                      : "border-transparent text-ink-70 hover:text-ink",
                  )}
                  key={item}
                  preventScrollReset
                  to={funnelStatusPath(funnel.id, status.id, item)}
                >
                  {t(sectionLabels[item])}
                </Link>
              ))}
            </nav>
            <div hidden={section !== "general"}>
              <StatusGeneralForm
                busy={busy}
                dirty={statusDirty}
                draft={draft}
                error={
                  saveStatus.variables?.statusId === status.id &&
                  saveStatus.isError
                }
                onCancel={() => {
                  setStatusDraft(undefined);
                  saveStatus.reset();
                }}
                onChange={(fields) => {
                  saveStatus.reset();
                  setStatusDraft({
                    id: status.id,
                    fields: { ...draft, ...fields },
                  });
                }}
                onMakeEntry={() => {
                  reorder.reset();
                  makeEntry.mutate({
                    funnelId: funnel.id,
                    statusId: status.id,
                  });
                }}
                onSave={() => void saveGeneralSettings()}
                saved={
                  saveStatus.variables?.statusId === status.id &&
                  saveStatus.isSuccess &&
                  !statusDirty
                }
                saving={saveStatus.isPending}
                status={status}
              />
            </div>
            <div hidden={section !== "follow-up"}>
              <StatusFollowUpForm
                followUp={followUp}
                timezone={workspaceTimezone}
              />
            </div>
            <div hidden={section !== "handoff"}>
              <StatusHandoffForm handoff={handoff} stageName={status.name} />
            </div>
            <div hidden={section !== "amocrm"}>
              {canConfigureAmoCrm ? (
                <StatusAmoCrmForm isEntry={status.is_entry} mapping={crm} />
              ) : (
                <p className="px-4 py-5 text-sm text-ink-70 sm:px-6">
                  {t("amocrm.readOnly")}
                </p>
              )}
            </div>
          </Card>
        </div>
      </div>

      {deleteStatusId === status.id && (
        <DeleteStatusDialog
          funnel={funnel}
          onClose={() => setDeleteStatusId(null)}
          onDeleted={() => {
            const active = matchPath(
              ROUTES.FUNNEL_STATUS,
              window.location.pathname,
            )?.params;
            if (
              active?.funnelId === funnel.id &&
              active.statusId === status.id
            ) {
              removedStatusId.current = status.id;
              setStatusDraft(undefined);
              followUp.reset();
              handoff.reset();
              crm.reset();
              void navigate(settingsPath, { replace: true });
            }
          }}
          status={status}
          workspaceId={workspaceId}
        />
      )}
      {blocker.state === "blocked" && (
        <FunnelDialog
          busy={false}
          description={t("discardChangesDescription")}
          onClose={blocker.reset}
          title={t("discardChangesTitle")}
        >
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <Button onClick={blocker.reset} variant="outline">
              {t("cancel")}
            </Button>
            <Button
              onClick={() => {
                setStatusDraft(undefined);
                followUp.reset();
                handoff.reset();
                crm.reset();
                blocker.proceed();
              }}
              variant="danger"
            >
              {t("discardChanges")}
            </Button>
          </div>
        </FunnelDialog>
      )}
    </div>
  );
}
