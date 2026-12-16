import { Pencil, RefreshCw, Search } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

import type { AIModel, AISettings } from "../api/ai-settings-api";
import { isSelectableModel } from "../model/model-eligibility";
import { useSyncAICatalog } from "../model/use-sync-ai-catalog";
import { AIModelEditor } from "./ai-model-editor";
import { AIOperationError } from "./ai-operation-error";
import { SettingSelect } from "./ai-settings-fields";
import { AITokenPrices } from "./ai-token-prices";

const pageSize = 25;
const priorityProviders = ["openai", "google", "xai", "anthropic", "deepseek"];

function providerOrder(provider: string) {
  const rank = priorityProviders.indexOf(provider.toLowerCase());
  return rank === -1 ? priorityProviders.length : rank;
}

const availabilityFilters = [
  "allModels",
  "enabled",
  "disabled",
  "unavailable",
  "replacedStatus",
] as const;
const catalogSorts = [
  "catalogOrder",
  "inputPriceOrder",
  "outputPriceOrder",
] as const;

function availability(model: AIModel) {
  if (model.replacement_model_id) return "replacedStatus";
  if (!model.available) return "unavailable";
  return isSelectableModel(model) ? "enabled" : "disabled";
}

export function AIModelCatalog({
  models,
  revision,
  settings,
  userId,
}: {
  models: AIModel[];
  revision: number;
  settings: AISettings;
  userId: string;
}) {
  const { t, i18n } = useTranslation("adminConsole");
  const [search, setSearch] = useState("");
  const [provider, setProvider] = useState("");
  const [filter, setFilter] = useState("allModels");
  const [sort, setSort] = useState("catalogOrder");
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<{
    model: AIModel;
    revision: number;
  } | null>(null);
  const sync = useSyncAICatalog(userId);
  const sortedProviders = [
    ...new Set(models.map((model) => model.provider)),
  ].sort((a, b) => providerOrder(a) - providerOrder(b) || a.localeCompare(b));
  const query = search.trim().toLowerCase();
  const filtered = models.filter(
    (model) =>
      (!provider || provider === model.provider) &&
      (filter === "allModels" || availability(model) === filter) &&
      `${model.effective_label ?? ""} ${model.label} ${model.effective_provider ?? ""} ${model.provider} ${model.id}`
        .toLowerCase()
        .includes(query),
  );
  const priceField =
    sort === "inputPriceOrder"
      ? "input_usd_per_million"
      : sort === "outputPriceOrder"
        ? "output_usd_per_million"
        : null;
  if (priceField) {
    const price = (model: AIModel) =>
      Number(
        (model.available ? model.pricing?.[priceField] : null) ?? Infinity,
      );
    filtered.sort((a, b) => price(a) - price(b) || 0);
  }
  const lastPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  const pageIndex = Math.min(page, lastPage);
  const offset = pageIndex * pageSize;
  const visible = filtered.slice(offset, offset + pageSize);
  const updatedAt = settings.catalog_updated_at
    ? new Date(settings.catalog_updated_at)
    : null;

  return (
    <>
      <Card className="overflow-hidden">
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold">{t("ai.catalog")}</h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                {t("ai.catalogDescription")}
              </p>
            </div>
            <Button
              disabled={sync.isPending}
              onClick={() => sync.mutate()}
              variant="outline"
            >
              <RefreshCw
                aria-hidden="true"
                className={`size-4 ${sync.isPending ? "motion-safe:animate-spin" : ""}`}
              />
              {t(sync.isPending ? "ai.syncing" : "ai.sync")}
            </Button>
          </div>
          <div className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))]">
            <label className="relative block">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
              />
              <Input
                aria-label={t("ai.search")}
                className="min-h-10 pr-3 pl-9"
                onChange={(event) => {
                  setSearch(event.currentTarget.value);
                  setPage(0);
                }}
                placeholder={t("ai.search")}
                type="search"
                value={search}
              />
            </label>
            <SettingSelect
              label={t("ai.provider")}
              onValueChange={(value) => {
                setProvider(value);
                setPage(0);
              }}
              options={[
                { value: "", label: t("ai.allProviders") },
                ...sortedProviders.map((name) => ({
                  value: name,
                  label: name,
                })),
              ]}
              value={provider}
            />
            <SettingSelect
              label={t("ai.availability")}
              onValueChange={(value) => {
                setFilter(value);
                setPage(0);
              }}
              options={availabilityFilters.map((value) => ({
                value,
                label: t(`ai.${value}`),
              }))}
              value={filter}
            />
            <SettingSelect
              label={t("ai.sort")}
              onValueChange={(value) => {
                setSort(value);
                setPage(0);
              }}
              options={catalogSorts.map((value) => ({
                value,
                label: t(`ai.${value}`),
              }))}
              value={sort}
            />
          </div>
          <p className="text-xs leading-5 text-muted" role="status">
            {updatedAt
              ? t("ai.syncedAt", {
                  date: new Intl.DateTimeFormat(i18n.resolvedLanguage, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(updatedAt),
                })
              : t("ai.neverSynced")}
          </p>
          <p className="text-xs text-muted">{t("ai.catalogPricingHint")}</p>
          <AIOperationError error={sync.error} fallback="syncError" />
        </div>
        {visible.length ? (
          <ul className="divide-y divide-line border-t border-line">
            {visible.map((model) => {
              const status = availability(model);
              const label = model.effective_label ?? model.label;
              const providerName = model.effective_provider ?? model.provider;
              return (
                <li
                  className="relative grid items-center gap-x-4 gap-y-2 px-5 py-3 sm:grid-cols-2 sm:px-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,8rem)_minmax(0,6.5rem)_minmax(0,12rem)]"
                  key={model.id}
                >
                  <div className="min-w-0">
                    <p className="font-medium break-words">{label}</p>
                    <p className="mt-1 text-xs break-all text-muted">
                      {model.id}
                    </p>
                  </div>
                  <div className="text-xs leading-5 break-words text-muted">
                    {model.context_length == null
                      ? model.provider
                      : `${model.provider} · ${t("ai.tokens", { count: model.context_length })}`}
                    {providerName !== model.provider && (
                      <p>
                        {t("ai.publicProviderLabel", {
                          provider: providerName,
                        })}
                      </p>
                    )}
                  </div>
                  <AITokenPrices model={model} />
                  <div className="flex flex-wrap gap-1.5">
                    <Badge tone={status === "enabled" ? "success" : "neutral"}>
                      {t(`ai.${status}`)}
                    </Badge>
                    {model.id === settings.agent_defaults.default_model_id && (
                      <Badge tone="brandSoft">{t("ai.default")}</Badge>
                    )}
                    {model.replacement_model_id && (
                      <p className="w-full text-xs break-all text-muted">
                        {t("ai.replaced", {
                          target: model.replacement_model_id,
                        })}
                      </p>
                    )}
                  </div>
                  <button
                    aria-haspopup="dialog"
                    aria-label={t("ai.editModel", { model: label })}
                    className="group absolute inset-0 w-full cursor-pointer motion-safe:transition-colors enabled:hover:bg-subtle/45 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset focus-visible:outline-none disabled:cursor-default"
                    disabled={sync.isPending}
                    onClick={(event) => {
                      event.currentTarget.focus({ preventScroll: true });
                      setEditing({ model, revision });
                    }}
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 flex w-16 items-center justify-end bg-linear-to-l from-subtle from-40% to-transparent pr-5 text-muted-strong opacity-0 motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-disabled:opacity-0 sm:w-20 sm:pr-6"
                    >
                      <Pencil className="size-4" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p
            className="border-t border-line px-5 py-7 text-center text-sm text-muted"
            role="status"
          >
            {t("ai.noModels")}
          </p>
        )}
        {!!visible.length && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4 sm:px-6">
            <p className="text-sm text-muted" role="status">
              {t("ai.modelCount", {
                start: offset + 1,
                end: offset + visible.length,
                total: filtered.length,
              })}
            </p>
            <div className="flex gap-2">
              <Button
                disabled={pageIndex === 0}
                onClick={() => setPage(pageIndex - 1)}
                size="sm"
                variant="outline"
              >
                {t("ai.backPage")}
              </Button>
              <Button
                disabled={pageIndex === lastPage}
                onClick={() => setPage(pageIndex + 1)}
                size="sm"
                variant="outline"
              >
                {t("ai.nextPage")}
              </Button>
            </div>
          </div>
        )}
      </Card>
      {editing && (
        <AIModelEditor
          {...editing}
          defaultHistoryMessages={settings.agent_defaults.history_messages}
          models={models}
          onClose={() => setEditing(null)}
          userId={userId}
        />
      )}
    </>
  );
}
