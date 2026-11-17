import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared/lib/cn";

import type { WorkspaceSummary } from "../api/workspaces-api";
import { timezoneLabel } from "../model/timezone-label";
import { useTimezones } from "../model/use-timezones";
import { useUpdateWorkspaceTimezone } from "../model/use-update-workspace-timezone";

export function WorkspaceTimezonePicker({
  workspace,
}: {
  workspace: WorkspaceSummary;
}) {
  const { t, i18n } = useTranslation("workspaces");
  const update = useUpdateWorkspaceTimezone();
  const current = timezoneLabel(
    workspace.timezone,
    i18n.resolvedLanguage ?? "ru",
  );
  const label = [
    ...new Set([current.offset, current.name].filter(Boolean)),
  ].join(" · ");
  if (workspace.role !== "owner" && workspace.role !== "admin") {
    return <span title={workspace.timezone}>{label}</span>;
  }
  return (
    <TimezoneSelect
      className="min-h-8 w-auto rounded-lg border-0 bg-transparent p-0 font-bold text-muted hover:bg-transparent hover:text-ink sm:max-w-88"
      description={t("timezoneDescription", { name: workspace.name })}
      timezone={workspace.timezone}
      onValueChange={async (timezone) => {
        await update.mutateAsync({ id: workspace.id, timezone });
      }}
    />
  );
}

export function TimezoneSelect({
  timezone,
  onValueChange,
  disabled = false,
  className,
  description,
  ariaLabel,
  valueLabel,
}: {
  timezone: string;
  onValueChange: (timezone: string) => void | Promise<void>;
  disabled?: boolean;
  className?: string;
  description?: string;
  ariaLabel?: string;
  valueLabel?: string;
}) {
  const { t, i18n } = useTranslation("workspaces");
  const locale = i18n.resolvedLanguage ?? "ru";
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(timezone);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement>();
  const listId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timezones = useTimezones(open);
  const current = timezoneLabel(timezone, locale);
  const label =
    valueLabel ??
    [...new Set([current.offset, current.name].filter(Boolean))].join(" · ");
  const options = useMemo(
    () =>
      timezones.data?.timezones
        .map((id) => ({ id, ...timezoneLabel(id, locale) }))
        .sort((a, b) => a.name.localeCompare(b.name, locale)) ?? [],
    [timezones.data, locale],
  );
  const query = search.trim().toLocaleLowerCase(locale);
  const visible = options.filter((option) =>
    `${option.name} ${option.offset} ${option.id}`
      .toLocaleLowerCase(locale)
      .includes(query),
  );
  const active = visible.find((option) => option.id === activeId) ?? visible[0];

  useEffect(() => {
    if (open) {
      listRef.current
        ?.querySelector('[data-active="true"]')
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [open, active?.id]);

  function changeOpen(next: boolean) {
    if (saving) return;
    if (next) {
      setPortalContainer(
        triggerRef.current?.closest<HTMLElement>('[role="dialog"]') ??
          undefined,
      );
    }
    setOpen(next);
    setSearch("");
    setActiveId(timezone);
    setFailed(false);
  }

  async function select(nextTimezone: string) {
    if (saving) return;
    if (nextTimezone === timezone) {
      setOpen(false);
      return;
    }
    setSaving(true);
    setFailed(false);
    try {
      await onValueChange(nextTimezone);
      setOpen(false);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Popover.Root onOpenChange={changeOpen} open={open}>
      <Popover.Trigger asChild>
        <button
          aria-label={`${ariaLabel ?? t("timezone")} — ${label}`}
          className={cn(
            "inline-flex min-h-12 w-full max-w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 text-left text-sm text-ink hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60",
            className,
          )}
          disabled={disabled}
          ref={triggerRef}
          title={timezone}
          type="button"
        >
          <span className="min-w-0 truncate">{label}</span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
        </button>
      </Popover.Trigger>
      <Popover.Portal container={portalContainer}>
        <Popover.Content
          align="end"
          aria-label={ariaLabel ?? t("timezone")}
          className="z-50 w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-xl border border-line bg-surface text-ink shadow-lg outline-none"
          collisionPadding={16}
          onEscapeKeyDown={(event) => {
            event.preventDefault();
            changeOpen(false);
          }}
          sideOffset={8}
        >
          <div className="border-b border-line p-3">
            {description && (
              <p className="mb-3 break-words text-sm leading-5 text-muted">
                {description}
              </p>
            )}
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              />
              <Input
                aria-activedescendant={
                  active ? `${listId}-${active.id}` : undefined
                }
                aria-autocomplete="list"
                aria-controls={listId}
                aria-expanded={open}
                aria-label={t("timezoneSearch")}
                autoComplete="off"
                className="min-h-10 pl-9"
                disabled={saving}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    const index = active ? visible.indexOf(active) : -1;
                    const step = event.key === "ArrowDown" ? 1 : -1;
                    const next =
                      visible[(index + step + visible.length) % visible.length];
                    if (next) setActiveId(next.id);
                  } else if (event.key === "Enter" && active) {
                    event.preventDefault();
                    void select(active.id);
                  }
                }}
                placeholder={t("timezoneSearch")}
                role="combobox"
                value={search}
              />
            </div>
          </div>
          <div
            aria-busy={saving || timezones.isPending}
            aria-label={ariaLabel ?? t("timezone")}
            className="max-h-[min(320px,40dvh)] overflow-y-auto overscroll-contain p-1"
            id={listId}
            ref={listRef}
            role="listbox"
          >
            {visible.map((option) => (
              <button
                key={option.id}
                aria-selected={option.id === timezone}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left outline-none hover:bg-brand-soft focus-visible:bg-brand-soft disabled:cursor-wait data-[active=true]:bg-subtle"
                data-active={option.id === active?.id}
                disabled={saving}
                id={`${listId}-${option.id}`}
                onClick={() => void select(option.id)}
                role="option"
                tabIndex={-1}
                type="button"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">
                    {option.name}
                  </span>
                  <span className="mt-0.5 block break-words text-xs text-muted">
                    {[option.offset, option.id].filter(Boolean).join(" · ")}
                  </span>
                </span>
                {option.id === timezone && (
                  <Check
                    aria-hidden="true"
                    className="size-4 shrink-0 text-brand"
                  />
                )}
              </button>
            ))}
          </div>
          {(timezones.isPending ||
            timezones.isError ||
            !visible.length ||
            saving ||
            failed) && (
            <div className="px-4 py-3 text-sm text-muted" role="status">
              {timezones.isPending && t("timezoneLoading")}
              {timezones.isError && (
                <div className="flex items-center justify-between gap-3">
                  <span>{t("timezoneLoadError")}</span>
                  <Button
                    onClick={() => void timezones.refetch()}
                    size="sm"
                    variant="ghost"
                  >
                    {t("retry")}
                  </Button>
                </div>
              )}
              {!timezones.isPending &&
                !timezones.isError &&
                !visible.length &&
                t("timezoneNoResults")}
              {saving && t("timezoneSaving")}
              {failed && (
                <p className="text-danger" role="alert">
                  {t("timezoneSaveError")}
                </p>
              )}
            </div>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
