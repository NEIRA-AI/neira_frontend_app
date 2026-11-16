import { Info, MessageCircleMore, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import {
  createFollowUpConfiguration,
  followUpChannelLabels,
  getFollowUpChannelOwners,
} from "../model/follow-up-draft";
import type { useStatusFollowUp } from "../model/use-status-follow-up";
import { FollowUpConfiguration } from "./follow-up/follow-up-configuration";
import { StatusEditorFooter } from "./status-editor-footer";

export function StatusFollowUpForm({
  followUp,
  timezone,
}: {
  followUp: ReturnType<typeof useStatusFollowUp>;
  timezone: string;
}) {
  const { t } = useTranslation("funnels");
  const { configurations, channels, edit: onChange } = followUp;
  const owners = getFollowUpChannelOwners(configurations);
  const availableChannels = channels.filter(
    ({ provider }) => !owners.has(provider),
  );

  function addConfiguration() {
    if (availableChannels.length > 0) {
      onChange([
        ...configurations,
        createFollowUpConfiguration(
          availableChannels.map(({ provider }) => provider),
          timezone,
        ),
      ]);
    }
  }

  if (!followUp.loaded) {
    return (
      <div className="space-y-3 px-4 py-5 sm:px-6" role="status">
        <p className="text-sm text-ink-70">
          {t(followUp.loadError ? "followUpLoadError" : "followUpLoading")}
        </p>
        {followUp.loadError && (
          <Button
            disabled={followUp.reloading}
            onClick={() => void followUp.reload()}
            variant="outline"
          >
            {t("followUpRetry")}
          </Button>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void followUp.submit();
      }}
    >
      <fieldset
        className="min-w-0 space-y-4 px-4 py-5 sm:px-6"
        disabled={followUp.saving}
      >
        <p className="flex items-start gap-2 text-sm leading-5 text-ink-70">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {t("followUpIntro")}
        </p>
        {configurations.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-brand-20 bg-subtle/25 px-4 py-10 text-center sm:py-12">
            <MessageCircleMore
              aria-hidden="true"
              className="mb-3 size-7 text-brand-strong"
            />
            <h3 className="text-base font-semibold">{t("followUpEmpty")}</h3>
            <p className="mt-1.5 max-w-sm text-sm leading-5 text-ink-70">
              {t("followUpEmptyHelp")}
            </p>
            <Button className="mt-4" onClick={addConfiguration}>
              <Plus aria-hidden="true" className="size-4" />
              {t("followUpConfigure")}
            </Button>
          </div>
        ) : (
          <>
            {configurations.map((configuration, index) => (
              <FollowUpConfiguration
                channelPolicies={channels}
                configuration={configuration}
                key={configuration.id}
                maxDelay={followUp.maxDelay}
                newConfiguration={!followUp.savedIds.has(configuration.id)}
                onChange={(next) =>
                  onChange(
                    configurations.map((item) =>
                      item.id === configuration.id ? next : item,
                    ),
                  )
                }
                onRemove={() =>
                  onChange(
                    configurations.filter(
                      (item) => item.id !== configuration.id,
                    ),
                  )
                }
                owners={owners}
                position={index + 1}
              />
            ))}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-line px-3 py-3 sm:px-4">
              <p className="min-w-0 flex-1 basis-56 text-sm leading-5 text-ink-70">
                {availableChannels.length > 0
                  ? t("followUpAvailableChannels", {
                      channels: availableChannels
                        .map(({ provider }) =>
                          t(followUpChannelLabels[provider]),
                        )
                        .join(", "),
                    })
                  : t("followUpAllChannelsInUse")}
              </p>
              <Button
                className="border-brand-20 text-brand-strong hover:bg-brand-soft"
                disabled={availableChannels.length === 0}
                onClick={addConfiguration}
                variant="outline"
              >
                <Plus aria-hidden="true" className="size-4" />
                {t("followUpAddConfiguration")}
              </Button>
            </div>
          </>
        )}
        {followUp.conflict ? (
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-warning-soft px-3 py-2.5 text-sm text-warning-ink"
            role="alert"
          >
            <p>{t("followUpConflict")}</p>
            <Button
              disabled={followUp.reloading}
              onClick={() => void followUp.reload()}
              size="sm"
              variant="outline"
            >
              {t("followUpReload")}
            </Button>
          </div>
        ) : followUp.saveError ? (
          <p className="text-sm text-danger" role="alert">
            {t("followUpSaveError")}
          </p>
        ) : null}
      </fieldset>
      <StatusEditorFooter
        busy={followUp.saving}
        dirty={followUp.dirty}
        disabled={!followUp.valid || followUp.conflict}
        onCancel={followUp.reset}
        saved={followUp.saved}
        sticky
      />
    </form>
  );
}
