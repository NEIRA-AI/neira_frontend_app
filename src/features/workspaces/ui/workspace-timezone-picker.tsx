import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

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
  const locale = i18n.resolvedLanguage ?? "ru";
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(workspace.timezone);
  const listId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const timezones = useTimezones(open);
  const update = useUpdateWorkspaceTimezone();
  const canManage = workspace.role === "owner" || workspace.role === "admin";
  const current = timezoneLabel(workspace.timezone, locale);
  const label = [
    ...new Set([current.offset, current.name].filter(Boolean)),
  ].join(" · ");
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
    if (update.isPending) return;
    setOpen(next);
    setSearch("");
    setActiveId(workspace.timezone);
    update.reset();
  }

  async function select(timezone: string) {
    if (update.isPending) return;
    if (timezone === workspace.timezone) {
      setOpen(false);
      return;
    }
    try {
      await update.mutateAsync({ id: workspace.id, timezone });
      setOpen(false);
    } catch {
      // Keep the picker open so the user can retry without losing their search.
    }
  }

  if (!canManage) {
    return <span title={workspace.timezone}>{label}</span>;
  }

  return (
    <Popover.Root onOpenChange={changeOpen} open={open}>
      <Popover.Trigger asChild>
        <button
          aria-label={`${t("timezone")} — ${label}`}
          className="inline-flex min-h-8 max-w-full cursor-pointer items-center gap-2 rounded-lg text-left font-bold text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:max-w-88"
          title={workspace.timezone}
          type="button"
        >
          <span className="min-w-0 truncate">{label}</span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          aria-label={t("timezone")}
          className="z-50 w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-xl border border-line bg-surface text-ink shadow-lg outline-none"
          collisionPadding={16}
          sideOffset={8}
        >
          <div className="border-b border-line p-3">
            <p className="mb-3 break-words text-sm leading-5 text-muted">
              {t("timezoneDescription", { name: workspace.name })}
            </p>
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
                disabled={update.isPending}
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
            aria-busy={update.isPending || timezones.isPending}
            aria-label={t("timezone")}
            className="max-h-[min(320px,40dvh)] overflow-y-auto overscroll-contain p-1"
            id={listId}
            ref={listRef}
            role="listbox"
          >
            {visible.map((option) => (
              <button
                key={option.id}
                aria-selected={option.id === workspace.timezone}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left outline-none hover:bg-brand-soft focus-visible:bg-brand-soft disabled:cursor-wait data-[active=true]:bg-subtle"
                data-active={option.id === active?.id}
                disabled={update.isPending}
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
                {option.id === workspace.timezone && (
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
            update.isPending ||
            update.isError) && (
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
              {update.isPending && t("timezoneSaving")}
              {update.isError && (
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
