import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Switch } from "@/shared/ui/switch";

import type { WazzupChannel } from "../api/wazzup-api";
import whatsappIcon from "../assets/whatsapp.svg";
import { WazzupStatusBadge } from "./channel-presentation";

export function WazzupChannelSelection({
  channels,
  missingSelection,
  busy,
  loading,
  loadError,
  saveError,
  onRefresh,
  onSave,
}: {
  channels: WazzupChannel[] | undefined;
  missingSelection: boolean;
  busy: boolean;
  loading: boolean;
  loadError: string | null;
  saveError: string | null;
  onRefresh: () => void;
  onSave: (channelIds: string[], onSaved: () => void) => void;
}) {
  const { t } = useTranslation("channels");
  const [draft, setDraft] = useState<ReadonlyMap<string, boolean>>(new Map());
  const checked = (channel: WazzupChannel) =>
    draft.get(channel.channel_id) ?? Boolean(channel.neira_channel_id);
  const changed =
    missingSelection ||
    channels?.some(
      (channel) => checked(channel) !== Boolean(channel.neira_channel_id),
    );

  function toggle(channel: WazzupChannel, selected: boolean) {
    setDraft((previous) => {
      const next = new Map(previous);
      if (selected === Boolean(channel.neira_channel_id))
        next.delete(channel.channel_id);
      else next.set(channel.channel_id, selected);
      return next;
    });
  }

  function save() {
    if (!channels || !changed || busy || loadError) return;
    onSave(
      channels.filter(checked).map((channel) => channel.channel_id),
      () => setDraft(new Map()),
    );
  }

  return (
    <Card className="space-y-4 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">{t("wazzupChannels")}</h2>
        <Button
          aria-label={t("wazzupRefreshChannels")}
          disabled={busy}
          onClick={onRefresh}
          size="sm"
          title={t("wazzupRefreshChannels")}
          variant="ghost"
        >
          <RotateCcw
            aria-hidden="true"
            className={`size-4 ${loading ? "motion-safe:animate-spin" : ""}`}
          />
        </Button>
      </div>
      {loadError && (
        <p className="text-sm text-danger" role="alert">
          {loadError}
        </p>
      )}
      {!channels && loading && (
        <p className="text-sm text-muted" role="status">
          {t("loading")}
        </p>
      )}
      {channels?.length === 0 && !loadError && (
        <p className="rounded-xl bg-subtle px-4 py-5 text-sm text-muted">
          {t("wazzupNoChannels")}
        </p>
      )}
      {!!channels?.length && (
        <ul className="divide-y divide-line rounded-xl border border-line">
          {channels.map((channel) => {
            const name = channel.plain_id || t("wazzupUnknownNumber");
            return (
              <li
                className="flex min-h-16 flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 py-3 sm:px-4"
                key={channel.channel_id}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img alt="" className="size-6 shrink-0" src={whatsappIcon} />
                  <span className="min-w-0 break-all text-sm font-medium">
                    {name}
                  </span>
                </div>
                <div className="ml-auto flex items-center gap-3 sm:gap-4">
                  <WazzupStatusBadge state={channel.state} />
                  <Switch
                    checked={checked(channel)}
                    disabled={busy || Boolean(loadError)}
                    label={t("wazzupChooseChannel", { name })}
                    onCheckedChange={(selected) => toggle(channel, selected)}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {missingSelection && !loadError && (
        <p className="text-sm text-muted">{t("wazzupMissingSelection")}</p>
      )}
      {saveError && (
        <p className="text-sm text-danger" role="alert">
          {saveError}
        </p>
      )}
      {channels && (
        <Button
          className="w-full sm:w-auto"
          disabled={busy || !changed || Boolean(loadError)}
          onClick={save}
        >
          {t("save")}
        </Button>
      )}
    </Card>
  );
}
