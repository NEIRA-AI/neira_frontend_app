import { Info, MessageCircleMore, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

import {
  createFollowUpConfiguration,
  followUpChannels,
  getFollowUpChannelOwners,
  type FollowUpConfigurationDraft,
} from "../model/follow-up-draft";
import { FollowUpConfiguration } from "./follow-up/follow-up-configuration";
import { StatusEditorFooter } from "./status-editor-footer";

export function StatusFollowUpPreview({
  configurations,
  onChange,
  timezone,
}: {
  configurations: FollowUpConfigurationDraft[];
  onChange: (configurations: FollowUpConfigurationDraft[]) => void;
  timezone: string;
}) {
  const { t } = useTranslation("funnels");
  const owners = getFollowUpChannelOwners(configurations);
  const availableChannels = followUpChannels.filter(
    ({ id }) => !owners.has(id),
  );

  function addConfiguration() {
    if (availableChannels.length > 0) {
      onChange([
        ...configurations,
        createFollowUpConfiguration(
          availableChannels.map(({ id }) => id),
          timezone,
        ),
      ]);
    }
  }

  return (
    <>
      <div className="space-y-4 px-4 py-5 sm:px-6">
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
                configuration={configuration}
                key={configuration.id}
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
                        .map(({ label }) => t(label))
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
      </div>
      <StatusEditorFooter
        dirty={configurations.length > 0}
        onCancel={() => onChange([])}
        preview
      />
    </>
  );
}
