import type { UseQueryResult } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, RefreshCw, Search } from "lucide-react";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { pageSize } from "../../api/admin-billing-api";

export const rowClass =
  "grid w-full cursor-pointer items-center gap-3 border-b border-line px-3 py-4 text-left text-sm outline-none transition-colors hover:bg-subtle/60 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset";
export const headClass =
  "hidden items-center gap-3 rounded-xl bg-subtle px-3 py-3 text-xs font-medium text-muted sm:grid";

export function SearchBar({
  placeholder,
  onSearch,
  onRefresh,
  fetching,
  children,
}: {
  placeholder: string;
  onSearch: (value: string) => void;
  onRefresh: () => void;
  fetching: boolean;
  children?: ReactNode;
}) {
  const { t } = useTranslation("adminConsole");
  const [value, setValue] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function submit(next: string) {
    window.clearTimeout(timer.current);
    onSearch(next.trim());
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        className={cn(
          "relative min-w-0 grow sm:basis-60",
          children ? "basis-full" : "basis-0",
        )}
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 size-4 text-muted"
        />
        <Input
          type="search"
          autoComplete="off"
          maxLength={320}
          className="min-h-10 pr-3 pl-9"
          placeholder={placeholder}
          aria-label={placeholder}
          value={value}
          onChange={({ currentTarget }) => {
            const next = currentTarget.value;
            setValue(next);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => onSearch(next.trim()), 250);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") submit(value);
          }}
        />
      </div>
      {children}
      <Button
        variant="outline"
        aria-label={t("payments.refresh")}
        title={t("payments.refresh")}
        disabled={fetching}
        className="size-10 shrink-0 px-0"
        onClick={() => {
          submit(value);
          onRefresh();
        }}
      >
        <RefreshCw
          aria-hidden="true"
          className={cn("size-4", fetching && "motion-safe:animate-spin")}
        />
      </Button>
    </div>
  );
}

export function LoadState({
  failed,
  onRetry,
}: {
  failed: boolean;
  onRetry: () => void;
}) {
  const { t } = useTranslation("adminConsole");
  return (
    <div
      role={failed ? "alert" : "status"}
      className="flex min-h-32 flex-col items-center justify-center gap-2 text-sm text-muted"
    >
      {t(failed ? "payments.failed" : "payments.loading")}
      {failed && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          {t("retry")}
        </Button>
      )}
    </div>
  );
}

export function Results<T>({
  query,
  empty,
  offset,
  onOffset,
  children,
}: {
  query: UseQueryResult<T[]>;
  empty: string;
  offset: number;
  onOffset: (offset: number) => void;
  children: (items: T[]) => ReactNode;
}) {
  const { t } = useTranslation("adminConsole");
  if (query.isError || !query.data)
    return (
      <LoadState failed={query.isError} onRetry={() => void query.refetch()} />
    );
  const rows = query.data.slice(0, pageSize);
  const more = query.data.length > pageSize;
  return (
    <div aria-busy={query.isFetching}>
      {rows.length ? (
        children(rows)
      ) : (
        <p className="py-12 text-center text-sm text-muted" role="status">
          {empty}
        </p>
      )}
      {(more || offset > 0) && (
        <div className="mt-4 flex items-center justify-between gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={offset === 0}
            onClick={() => onOffset(Math.max(0, offset - pageSize))}
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
            {t("payments.previous")}
          </Button>
          <span className="text-sm text-muted tabular-nums">
            {rows.length > 0 && `${offset + 1}–${offset + rows.length}`}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!more}
            onClick={() => onOffset(offset + pageSize)}
          >
            {t("payments.next")}
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
