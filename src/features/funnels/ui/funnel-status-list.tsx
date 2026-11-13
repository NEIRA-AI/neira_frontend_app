import { DragDropProvider, KeyboardSensor } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { ChevronDown, CircleDot, GripVertical, Plus } from "lucide-react";
import {
  useId,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import {
  funnelStatusPath,
  type FunnelStatusSection,
} from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type { CreateStatusInput, StatusRead } from "../api/funnels-api";

const statusRowClassName =
  "flex min-w-0 items-center rounded-xl border border-transparent not-data-selected:hover:bg-subtle data-selected:border-[color:color-mix(in_srgb,var(--status-accent)_40%,transparent)] data-selected:bg-[var(--status-soft)]";

function statusRowColors(color: StatusRead["color"]): CSSProperties {
  return {
    "--status-accent": `var(--funnel-${color})`,
    "--status-soft": `var(--funnel-${color}-soft)`,
  } as CSSProperties;
}

function StatusLink({
  status,
  selected,
  to,
  onSelect,
}: {
  status: StatusRead;
  selected: boolean;
  to: string;
  onSelect: () => void;
}) {
  return (
    <Link
      aria-current={selected ? "page" : undefined}
      className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand aria-[current=page]:font-semibold"
      onClick={onSelect}
      to={to}
    >
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-full bg-[color:color-mix(in_srgb,var(--status-accent)_25%,var(--ui-surface))] text-xs font-semibold text-[color:color-mix(in_srgb,var(--status-accent)_42%,var(--ui-ink))] tabular-nums"
      >
        {status.position + 1}
      </span>
      <span className="min-w-0 truncate" title={status.name}>
        {status.name}
      </span>
    </Link>
  );
}

function SortableStatus({
  status,
  index,
  disabled,
  selected,
  children,
}: {
  status: StatusRead;
  index: number;
  disabled: boolean;
  selected: boolean;
  children: ReactNode;
}) {
  const { t } = useTranslation("funnels");
  const { ref, handleRef, isDragging } = useSortable({
    id: status.id,
    index,
    disabled,
  });

  return (
    <li
      className={cn(
        statusRowClassName,
        isDragging && "bg-surface shadow-md data-selected:bg-surface",
      )}
      data-selected={selected || undefined}
      ref={ref}
      style={statusRowColors(status.color)}
    >
      <button
        aria-label={t("moveStatus", { name: status.name })}
        className="grid size-8 shrink-0 cursor-grab touch-none place-items-center rounded-lg text-muted-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand active:cursor-grabbing disabled:cursor-default disabled:opacity-40"
        disabled={disabled}
        ref={handleRef}
        type="button"
      >
        <GripVertical aria-hidden="true" className="size-4" />
      </button>
      {children}
    </li>
  );
}

export function FunnelStatusList({
  funnelId,
  statuses,
  activeStatus,
  section,
  busy,
  onCreate,
  onReorder,
}: {
  funnelId: string;
  statuses: StatusRead[];
  activeStatus: StatusRead;
  section: FunnelStatusSection;
  busy: boolean;
  onCreate: (
    values: Pick<CreateStatusInput, "name" | "classification_instructions">,
  ) => Promise<boolean>;
  onReorder: (ids: string[]) => void;
}) {
  const { t } = useTranslation("funnels");
  const contentId = useId();
  const nameId = useId();
  const instructionsId = useId();
  const [expanded, setExpanded] = useState(false);
  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [createFailed, setCreateFailed] = useState(false);
  const [entry, ...sortable] = statuses;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || busy) return;
    setCreateFailed(false);
    if (
      await onCreate({
        name: name.trim(),
        classification_instructions: instructions.trim() || null,
      })
    ) {
      setName("");
      setInstructions("");
      setExpanded(false);
    } else {
      setCreateFailed(true);
    }
  }

  function renderLink(status: StatusRead) {
    const selected = activeStatus.id === status.id;
    return (
      <StatusLink
        onSelect={() => setExpanded(false)}
        selected={selected}
        status={status}
        to={funnelStatusPath(
          funnelId,
          status.id,
          selected ? section : "general",
        )}
      />
    );
  }

  return (
    <Card className="min-w-0">
      <div className="hidden border-b border-line px-4 py-4 @min-[760px]:block">
        <h2 className="text-base font-semibold">{t("statusListTitle")}</h2>
        {sortable.length > 1 && (
          <p className="mt-1 text-xs leading-5 text-ink-70">
            {t("statusListDragHelp")}
          </p>
        )}
      </div>
      <button
        aria-controls={contentId}
        aria-expanded={expanded}
        className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand @min-[760px]:hidden"
        onClick={() => setExpanded(!expanded)}
        type="button"
      >
        <span className="shrink-0">{t("statuses")}</span>
        <span className="ml-auto flex min-w-0 items-center gap-1.5 font-normal text-ink-70">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: `var(--funnel-${activeStatus.color})` }}
          />
          <span className="min-w-0 truncate">{activeStatus.name}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 shrink-0 text-muted", expanded && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "px-2.5 pt-2.5 pb-3",
          !expanded && "hidden @min-[760px]:block",
        )}
        id={contentId}
      >
        <nav aria-label={t("statusListTitle")}>
          <DragDropProvider
            sensors={(defaults) => [
              ...defaults.filter((sensor) => sensor !== KeyboardSensor),
              KeyboardSensor.configure({ offset: { x: 0, y: 50 } }),
            ]}
            onDragEnd={(event) => {
              const { source } = event.operation;
              if (event.canceled || busy || !entry || !isSortable(source))
                return;
              const { initialIndex, index } = source;
              const moved = sortable[initialIndex];
              if (initialIndex === index || !moved || !sortable[index]) return;
              const ids = sortable.map(({ id }) => id);
              ids.splice(initialIndex, 1);
              ids.splice(index, 0, moved.id);
              onReorder([entry.id, ...ids]);
            }}
          >
            <ol className="space-y-1">
              {entry && (
                <li
                  className={statusRowClassName}
                  data-selected={activeStatus.id === entry.id || undefined}
                  style={statusRowColors(entry.color)}
                >
                  <span
                    className="grid size-8 shrink-0 place-items-center text-muted"
                    title={t("entry")}
                  >
                    <CircleDot aria-hidden="true" className="size-4" />
                    <span className="sr-only">{t("entry")}</span>
                  </span>
                  {renderLink(entry)}
                </li>
              )}
              {sortable.map((status, index) => (
                <SortableStatus
                  disabled={busy || sortable.length < 2}
                  index={index}
                  key={status.id}
                  selected={activeStatus.id === status.id}
                  status={status}
                >
                  {renderLink(status)}
                </SortableStatus>
              ))}
            </ol>
          </DragDropProvider>
        </nav>
        <form
          className="mt-3 grid gap-2.5 rounded-xl border border-dashed border-brand-20 p-2.5"
          onSubmit={(event) => void submit(event)}
        >
          <label className="sr-only" htmlFor={nameId}>
            {t("newStatusName")}
          </label>
          <Input
            className="min-h-10 px-3 placeholder:text-ink-70"
            disabled={busy}
            id={nameId}
            maxLength={120}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("newStatusName")}
            required
            value={name}
          />
          <label className="sr-only" htmlFor={instructionsId}>
            {t("classificationInstructions")}
          </label>
          <textarea
            className="min-h-16 w-full resize-y rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-70 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 disabled:opacity-60"
            disabled={busy}
            id={instructionsId}
            maxLength={2000}
            onChange={(event) => setInstructions(event.target.value)}
            placeholder={t("classificationInstructions")}
            rows={2}
            value={instructions}
          />
          {createFailed && (
            <p className="text-xs text-danger" role="alert">
              {t("statusCreateError")}
            </p>
          )}
          <Button disabled={busy || !name.trim()} type="submit">
            <Plus aria-hidden="true" className="size-4" />
            {t("addAnotherStatus")}
          </Button>
        </form>
      </div>
    </Card>
  );
}
