import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/select";

import type { useAmoCrmRule } from "../model/use-amocrm-rule";
import { StatusEditorFooter } from "./status-editor-footer";

export function StatusAmoCrmForm({
  isEntry,
  mapping,
}: {
  isEntry: boolean;
  mapping: ReturnType<typeof useAmoCrmRule>;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const [confirmRemoval, setConfirmRemoval] = useState(false);
  const {
    connection,
    connected,
    rule,
    pipelines,
    pipeline,
    destination,
    target,
    busy,
  } = mapping;
  const options = pipelines.data?.pipelines ?? [];
  const confirming = confirmRemoval && Boolean(rule.data?.rule);
  const loading = connection.isPending || rule.isPending;
  const failedQuery = connection.isError
    ? connection
    : rule.isError
      ? rule
      : null;

  if (failedQuery || loading) {
    return (
      <div className="space-y-3 px-4 py-5 sm:px-6">
        {failedQuery ? (
          <>
            <p className="text-sm text-danger" role="alert">
              {t("amocrm.loadError")}
            </p>
            <Button
              disabled={failedQuery.isFetching}
              onClick={() => void failedQuery.refetch()}
              size="sm"
              variant="outline"
            >
              {t("retry")}
            </Button>
          </>
        ) : (
          <p className="text-sm text-ink-70" role="status">
            {t("amocrm.loading")}
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        mapping.submit();
      }}
    >
      <div className="space-y-5 px-4 py-5 sm:px-6">
        <p className="text-sm leading-6 text-ink-70">{t("amocrm.hint")}</p>
        {!connected ? (
          <div className="space-y-3">
            <p className="text-sm text-ink-70">
              {t(
                connection.data?.reconnect_required
                  ? "amocrm.reconnect"
                  : "amocrm.notConnected",
              )}
            </p>
            <Button asChild size="sm" variant="outline">
              <Link to={ROUTES.TOOLS}>{t("amocrm.tools")}</Link>
            </Button>
          </div>
        ) : pipelines.isError ? (
          <div className="space-y-3">
            <p className="text-sm text-danger" role="alert">
              {t("amocrm.pipelinesError")}
            </p>
            <Button
              disabled={pipelines.isFetching}
              onClick={() => void pipelines.refetch()}
              size="sm"
              variant="outline"
            >
              {t("retry")}
            </Button>
          </div>
        ) : pipelines.isPending ? (
          <p className="text-sm text-ink-70" role="status">
            {t("amocrm.pipelinesLoading")}
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid content-start gap-2">
                <label
                  className="text-sm font-medium"
                  htmlFor={`${id}-pipeline`}
                >
                  {t("amocrm.pipeline")}
                </label>
                <Select
                  ariaLabel={t("amocrm.pipeline")}
                  className="w-full"
                  disabled={options.length === 0 || busy || confirming}
                  id={`${id}-pipeline`}
                  onValueChange={(value) =>
                    mapping.edit({ pipeline_id: Number(value), status_id: 0 })
                  }
                  options={options.map((item) => ({
                    value: String(item.id),
                    label: item.name,
                  }))}
                  placeholder={t("amocrm.choosePipeline")}
                  value={pipeline ? String(pipeline.id) : ""}
                />
              </div>
              <div className="grid content-start gap-2">
                <label className="text-sm font-medium" htmlFor={`${id}-status`}>
                  {t("amocrm.stage")}
                </label>
                <Select
                  ariaLabel={t("amocrm.stage")}
                  className="w-full"
                  disabled={!pipeline?.statuses.length || busy || confirming}
                  id={`${id}-status`}
                  onValueChange={(value) => {
                    if (pipeline) {
                      mapping.edit({ status_id: Number(value) });
                    }
                  }}
                  options={(pipeline?.statuses ?? []).map((item) => ({
                    value: String(item.id),
                    label: item.name,
                  }))}
                  placeholder={t("amocrm.chooseStage")}
                  value={destination ? String(destination.id) : ""}
                />
              </div>
            </div>
            {isEntry && options.length > 0 && (
              <label className="flex items-start gap-3 rounded-xl border border-line p-3">
                <input
                  aria-describedby={`${id}-create-hint`}
                  checked={Boolean(target?.create_on_entry)}
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed"
                  disabled={busy || confirming}
                  onChange={(event) =>
                    mapping.edit({ create_on_entry: event.target.checked })
                  }
                  type="checkbox"
                />
                <span>
                  <span className="block text-sm font-medium">
                    {t("amocrm.createOnEntry")}
                  </span>
                  <span
                    className="mt-1 block text-xs text-ink-70"
                    id={`${id}-create-hint`}
                  >
                    {t("amocrm.createOnEntryHint")}
                  </span>
                </span>
              </label>
            )}
            {options.length === 0 ? (
              <p className="text-sm text-ink-70">
                {t("amocrm.emptyPipelines")}
              </p>
            ) : (
              Boolean(target?.status_id) &&
              !destination && (
                <p className="text-sm text-ink-70" role="status">
                  {t("amocrm.destinationMissing")}
                </p>
              )
            )}
          </>
        )}
        {rule.data?.rule && (
          <div className="flex flex-wrap items-center gap-2">
            {confirming && (
              <p className="w-full text-sm text-ink-70" role="status">
                {t(
                  isEntry && rule.data.rule.create_on_entry
                    ? "amocrm.removeCreateConfirm"
                    : "amocrm.removeConfirm",
                )}
              </p>
            )}
            <Button
              disabled={busy}
              onClick={() => {
                if (confirming) mapping.remove(() => setConfirmRemoval(false));
                else setConfirmRemoval(true);
              }}
              size="sm"
              variant={confirming ? "danger" : "outline"}
            >
              {t("amocrm.remove")}
            </Button>
            {confirming && (
              <Button
                disabled={busy}
                onClick={() => setConfirmRemoval(false)}
                size="sm"
                variant="outline"
              >
                {t("cancel")}
              </Button>
            )}
          </div>
        )}
        {mapping.error && (
          <p className="text-sm text-danger" role="alert">
            {t("amocrm.saveError")}
          </p>
        )}
      </div>
      <StatusEditorFooter
        busy={busy}
        dirty={mapping.dirty}
        disabled={!connected || !destination || confirming}
        onCancel={mapping.reset}
        saved={mapping.saved}
      />
    </form>
  );
}
