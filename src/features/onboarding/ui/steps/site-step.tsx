import { Buildings, ChatCircleText, Target } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import {
  ADDRESSING_OPTIONS,
  LANGUAGE_OPTIONS,
  ONBOARDING_LIMITS,
  TONE_OPTIONS,
  siteHost,
} from "../../model/constants";
import type { OnboardingDraft } from "../../model/onboarding-draft";
import type { SiteValues } from "../../model/use-onboarding-flow";
import { AgentPreviewCard, PreviewChip } from "../agent-preview-card";
import { Field, NoticeBox } from "../form-parts";
import { Button, Input, Label, SimpleSelect, Switch } from "../kit";
import { ShimmerHints } from "../shimmer-hints";
import { SiteFavicon } from "../site-favicon";
import { SplitLayout } from "../split-layout";
import { TaskGoals } from "../task-goals";

const normalizeSiteUrl = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

export function SiteStep({
  draft,
  initialSiteUrl,
  isSubmitting,
  error,
  onBack,
  onSubmit,
}: {
  draft: OnboardingDraft;
  initialSiteUrl: string | null | undefined;
  isSubmitting: boolean;
  error?: string | null;
  onBack: () => void;
  onSubmit: (values: SiteValues) => void;
}) {
  const { t } = useTranslation("onboarding");
  const [noSite, setNoSite] = useState(initialSiteUrl === null);
  const [siteUrl, setSiteUrl] = useState(initialSiteUrl ?? "");
  const [invalid, setInvalid] = useState(false);
  const [tone, setTone] = useState(draft.communicationTone);
  const [addressing, setAddressing] = useState(draft.clientAddressing);
  const [language, setLanguage] = useState(draft.communicationLanguage);
  const hostname = noSite ? "" : siteHost(normalizeSiteUrl(siteUrl));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = normalizeSiteUrl(siteUrl);
    if (
      !noSite &&
      (url.length > ONBOARDING_LIMITS.siteUrl || !siteHost(url).includes("."))
    ) {
      setInvalid(true);
      return;
    }
    onSubmit({
      siteUrl: noSite ? null : url,
      communicationTone: tone,
      clientAddressing: addressing,
      communicationLanguage: language,
    });
  }

  const selectOptions = <T extends string>(
    values: readonly T[],
    prefix: string,
  ) =>
    values.map((value) => ({
      value,
      label: t(`${prefix}.${value}` as "site.tone.business"),
    }));

  return (
    <SplitLayout
      aside={
        <>
          <AgentPreviewCard
            name={draft.agentName}
            sections={[
              {
                icon: Target,
                label: t("preview.goal"),
                content: (
                  <TaskGoals
                    placeholder={t("preview.goalPlaceholder")}
                    tasks={draft.agentTasks}
                  />
                ),
              },
              {
                icon: Buildings,
                label: t("preview.about"),
                content: t("preview.aboutPlaceholder"),
              },
              {
                icon: ChatCircleText,
                label: t("preview.addressing"),
                content: (
                  <div className="flex flex-wrap gap-1.5">
                    <PreviewChip>{t(`preview.tone.${tone}`)}</PreviewChip>
                    <PreviewChip>
                      {t(`preview.addressingChip.${addressing}`)}
                    </PreviewChip>
                  </div>
                ),
              },
            ]}
            subtitle={hostname || t("preview.companyPlaceholder")}
          />
          {isSubmitting && (
            <ShimmerHints
              className="mt-8"
              hints={
                t("processing.site.hints", { returnObjects: true }) as string[]
              }
            />
          )}
        </>
      }
      description={t("site.description")}
      footer={
        <div className="flex gap-3">
          <Button
            disabled={isSubmitting}
            onClick={onBack}
            tone="muted"
            type="button"
          >
            {t("back")}
          </Button>
          <Button
            className="flex-1"
            disabled={!noSite && !siteUrl.trim()}
            loading={isSubmitting}
            type="submit"
          >
            {noSite ? t("next") : t("site.submit")}
          </Button>
        </div>
      }
      onSubmit={submit}
      step="site"
      title={t("site.title")}
    >
      <fieldset className="space-y-5" disabled={isSubmitting}>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="onboarding-site-url">
              {t("site.siteUrlLabel")}
            </Label>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-ob-muted">
              {t("site.noSite")}
              <Switch
                checked={noSite}
                onCheckedChange={(checked) => {
                  setNoSite(checked);
                  setInvalid(false);
                }}
              />
            </label>
          </div>
          <div className="relative">
            <SiteFavicon
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              hostname={hostname}
            />
            <Input
              autoComplete="url"
              className="pl-9"
              disabled={noSite}
              id="onboarding-site-url"
              inputMode="url"
              onChange={(event) => {
                setSiteUrl(event.target.value);
                setInvalid(false);
              }}
              placeholder="example.com"
              value={noSite ? "" : siteUrl}
            />
          </div>
          {invalid && (
            <p className="text-xs text-red-500">
              {t("site.validation.invalidUrl")}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label={t("site.toneLabel")}>
            <SimpleSelect
              onValueChange={setTone}
              options={selectOptions(TONE_OPTIONS, "site.tone")}
              value={tone}
            />
          </Field>
          <Field label={t("site.addressingLabel")}>
            <SimpleSelect
              onValueChange={setAddressing}
              options={selectOptions(ADDRESSING_OPTIONS, "site.addressing")}
              value={addressing}
            />
          </Field>
        </div>

        <Field label={t("site.languageLabel")}>
          <SimpleSelect
            onValueChange={setLanguage}
            options={selectOptions(LANGUAGE_OPTIONS, "site.language")}
            value={language}
          />
        </Field>

        {error && <NoticeBox tone="error">{error}</NoticeBox>}
      </fieldset>
    </SplitLayout>
  );
}
