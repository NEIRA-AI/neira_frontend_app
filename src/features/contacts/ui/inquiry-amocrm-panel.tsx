import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { ArrowUpRight, Link2 } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import {
  amoCrmLinkKey,
  getAmoCrmLink,
  removeAmoCrmLink,
  saveAmoCrmLink,
} from "@/features/tools";
import { ROUTES } from "@/shared/config/routes";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

type Props = {
  canWrite: boolean;
  inquiryId: string;
  workspaceId: string;
};

function safeDealUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      /^[a-z0-9-]+\.amocrm\.ru$/i.test(url.hostname)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function InquiryAmoCrmPanel(props: Props) {
  const { t } = useTranslation("contacts");
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4">
      <Button
        aria-controls={open ? id : undefined}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        size="sm"
        variant="outline"
      >
        <Link2 aria-hidden="true" className="size-4" />
        {t("amocrm.title")}
      </Button>
      {open && <InquiryAmoCrmLink {...props} id={id} />}
    </div>
  );
}

function InquiryAmoCrmLink({
  canWrite,
  id,
  inquiryId,
  workspaceId,
}: Props & { id: string }) {
  const { t } = useTranslation("contacts");
  const client = useQueryClient();
  const key = amoCrmLinkKey(workspaceId, inquiryId);
  const [draft, setDraft] = useState("");
  const [confirmRemoval, setConfirmRemoval] = useState(false);
  const linkQuery = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => getAmoCrmLink(workspaceId, inquiryId, signal),
    refetchInterval: (query) => {
      const current = query.state.data;
      if (!current?.link) {
        return current?.creation_status === "pending" ? 4000 : false;
      }
      return current.link.last_delivery_status === "pending" ? 4000 : 15000;
    },
    retry: false,
  });
  const change = useMutation({
    mutationFn: async (leadId: number | null) => {
      if (leadId !== null) {
        return saveAmoCrmLink(workspaceId, inquiryId, { lead_id: leadId });
      }
      await removeAmoCrmLink(workspaceId, inquiryId);
      return { link: null, creation_status: null };
    },
    onMutate: () => client.cancelQueries({ queryKey: key }),
    onSuccess: (result) => {
      client.setQueryData(key, result);
      setConfirmRemoval(false);
      setDraft("");
    },
    onError: () => {
      void client.invalidateQueries({ queryKey: key });
    },
  });
  const link = linkQuery.data?.link;
  const creation = linkQuery.data?.creation_status;
  const leadId = Number(draft);
  const valid =
    /^[0-9]+$/.test(draft) && Number.isSafeInteger(leadId) && leadId > 0;
  const delivery = link?.last_delivery_status;
  const dealUrl = link?.url ? safeDealUrl(link.url) : null;
  const errorCode = isAxiosError<{ detail?: { code?: string } }>(change.error)
    ? change.error.response?.data?.detail?.code
    : undefined;
  const connectionError =
    errorCode === "amocrm_not_connected" ||
    errorCode === "amocrm_reconnect_required" ||
    errorCode === "amocrm_account_mismatch" ||
    errorCode === "amocrm_connection_changed";
  const creationInProgress = errorCode === "amocrm_creation_in_progress";

  return (
    <section
      aria-label={t("amocrm.title")}
      className="mt-3 space-y-3 rounded-xl border border-line p-4"
      id={id}
    >
      {linkQuery.isPending ? (
        <p className="text-sm text-muted-strong" role="status">
          {t("amocrm.loading")}
        </p>
      ) : linkQuery.isError && !linkQuery.data ? (
        <>
          <p className="text-sm text-danger" role="alert">
            {t("amocrm.loadError")}
          </p>
          <Button
            disabled={linkQuery.isFetching}
            onClick={() => void linkQuery.refetch()}
            size="sm"
            variant="outline"
          >
            {t("retry")}
          </Button>
        </>
      ) : link ? (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {dealUrl ? (
              <a
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-strong hover:underline"
                href={dealUrl}
                rel="noreferrer"
                target="_blank"
              >
                {t("amocrm.deal", { id: String(link.lead_id) })}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <p className="text-sm font-medium">
                {t("amocrm.deal", { id: String(link.lead_id) })}
              </p>
            )}
            {delivery === "pending" ||
            delivery === "sent" ||
            delivery === "failed" ? (
              <Badge
                tone={
                  delivery === "failed"
                    ? "warning"
                    : delivery === "sent"
                      ? "success"
                      : "neutral"
                }
              >
                {t(`amocrm.delivery_${delivery}`)}
              </Badge>
            ) : null}
          </div>
          {canWrite && (
            <div className="flex flex-wrap gap-2">
              {confirmRemoval && (
                <p className="w-full text-sm text-muted-strong" role="status">
                  {t("amocrm.removeConfirm")}
                </p>
              )}
              <Button
                disabled={change.isPending}
                onClick={() => {
                  if (confirmRemoval) change.mutate(null);
                  else setConfirmRemoval(true);
                }}
                size="sm"
                variant={confirmRemoval ? "danger" : "outline"}
              >
                {t("amocrm.remove")}
              </Button>
              {confirmRemoval && (
                <Button
                  disabled={change.isPending}
                  onClick={() => {
                    change.reset();
                    setConfirmRemoval(false);
                  }}
                  size="sm"
                  variant="outline"
                >
                  {t("amocrm.cancel")}
                </Button>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {creation && (
            <div className="space-y-2" role="status">
              <Badge tone={creation === "pending" ? "neutral" : "warning"}>
                {t(`amocrm.creation_${creation}`)}
              </Badge>
              {creation === "uncertain" && canWrite && (
                <p className="text-sm text-muted-strong">
                  {t("amocrm.creationUncertainHint")}
                </p>
              )}
            </div>
          )}
          {canWrite ? (
            <form
              className="space-y-2"
              onSubmit={(event) => {
                event.preventDefault();
                if (valid && !change.isPending) change.mutate(leadId);
              }}
            >
              <label
                className="block text-sm font-medium"
                htmlFor={`${id}-lead`}
              >
                {t("amocrm.leadId")}
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  autoComplete="off"
                  className="min-w-32 basis-40"
                  disabled={change.isPending}
                  id={`${id}-lead`}
                  inputMode="numeric"
                  maxLength={16}
                  onChange={(event) => {
                    change.reset();
                    setDraft(event.target.value.trim());
                  }}
                  value={draft}
                />
                <Button
                  disabled={!valid || change.isPending}
                  size="sm"
                  type="submit"
                >
                  {t(change.isPending ? "amocrm.saving" : "amocrm.link")}
                </Button>
              </div>
              <p className="text-xs text-muted-strong">
                {t("amocrm.leadHint")}
              </p>
            </form>
          ) : !creation ? (
            <p className="text-sm text-muted-strong">{t("amocrm.empty")}</p>
          ) : null}
        </>
      )}
      {change.isError && !(creationInProgress && link) && (
        <div className="space-y-2 text-sm text-danger" role="alert">
          <p>
            {t(
              creationInProgress
                ? "amocrm.creationInProgress"
                : connectionError
                  ? "amocrm.connectionError"
                  : errorCode === "amocrm_deal_not_found"
                    ? "amocrm.dealMissing"
                    : errorCode === "amocrm_deal_already_linked"
                      ? "amocrm.dealAlreadyLinked"
                      : "amocrm.saveError",
            )}
          </p>
          {connectionError && (
            <Link
              className="font-medium text-brand-strong hover:underline"
              to={ROUTES.TOOLS}
            >
              {t("amocrm.tools")}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
