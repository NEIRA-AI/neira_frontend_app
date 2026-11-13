import { Bell, Mail, Send } from "lucide-react";
import { useId, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Switch } from "@/shared/ui/switch";

import type { useStatusHandoff } from "../model/use-status-handoff";
import { StatusEditorFooter } from "./status-editor-footer";
import { StatusHandoffMessagePreview } from "./status-handoff-message-preview";

const sampleKeys = {
  old_status_name: "handoffSamplePreviousStage",
  client_name: "handoffSampleClient",
  client_contacts: "handoffSampleContacts",
  external_client_username: "handoffSampleUsername",
  channel_type: "handoffSampleChannel",
  agent_name: "handoffSampleAgent",
  current_date: "handoffSampleDate",
  current_time: "handoffSampleTime",
  dialog_link: "handoffSampleDialogLink",
  dialog_id: "handoffSampleDialogId",
  status_explanation: "handoffSampleReason",
  custom_summary: "handoffSampleSummary",
} as const;

const variableNames = ["status_name", ...Object.keys(sampleKeys)];

const deliveryChannels = [
  { key: "telegram", label: "handoffTelegram", icon: Send },
  { key: "email", label: "handoffEmail", icon: Mail },
  { key: "in_app", label: "handoffInApp", icon: Bell },
] as const;

const handoffOptions = [
  { key: "repeat", label: "handoffRepeat", hint: "handoffRepeatHint" },
  { key: "pause_agent", label: "handoffPause", hint: "handoffPauseHint" },
  {
    key: "on_manual_change",
    label: "handoffManual",
    hint: "handoffManualHint",
  },
] as const;

const fieldClassName =
  "block w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-6 text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15";

export function StatusHandoffForm({
  handoff,
  stageName,
}: {
  handoff: ReturnType<typeof useStatusHandoff>;
  stageName: string;
}) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const templateField = useRef<HTMLTextAreaElement>(null);
  const { configuration } = handoff;
  if (!configuration) {
    return (
      <div className="space-y-3 px-4 py-5 sm:px-6">
        {handoff.loadError ? (
          <>
            <p className="text-sm text-danger" role="alert">
              {t("handoffLoadError")}
            </p>
            <Button
              disabled={handoff.reloading}
              onClick={() => void handoff.reload()}
              size="sm"
              variant="outline"
            >
              {t("retry")}
            </Button>
          </>
        ) : (
          <p className="text-sm text-ink-70" role="status">
            {t("handoffLoading")}
          </p>
        )}
      </div>
    );
  }

  const { enabled } = configuration;
  const channels = configuration.channels ?? ["in_app"];
  const template = configuration.template ?? t("handoffTemplateDefault");
  const summary =
    configuration.summary_instructions ?? t("handoffSummaryDefault");
  const defaultEmailSubject = t("handoffEmailSubjectDefault", {
    name: stageName,
  });
  const emailSubject = configuration.email_subject ?? "";
  const validation = enabled
    ? !template.trim()
      ? "handoffMessageRequired"
      : !channels.length
        ? "handoffChannelRequired"
        : null
    : null;
  const error = handoff.conflict
    ? "handoffConflict"
    : handoff.saveError
      ? "handoffSaveError"
      : validation;
  const message = template.replace(
    /<([a-z_]+)>/g,
    (placeholder, name: string) => {
      if (name === "status_name") return stageName;
      if (!Object.hasOwn(sampleKeys, name)) return placeholder;
      return t(sampleKeys[name as keyof typeof sampleKeys]);
    },
  );

  function insertVariable(name: string) {
    const field = templateField.current;
    if (!field) return;
    const { selectionStart, selectionEnd } = field;
    const token = `<${name}>`;
    const next =
      template.slice(0, selectionStart) + token + template.slice(selectionEnd);
    if (next.length > field.maxLength) return;
    handoff.edit({ template: next });
    requestAnimationFrame(() => {
      field.focus({ preventScroll: true });
      const end = selectionStart + token.length;
      field.setSelectionRange(end, end);
    });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!validation) {
          void handoff.submit({
            ...configuration,
            channels,
            template,
            email_subject: emailSubject.trim() || null,
            summary_instructions: summary,
          });
        }
      }}
    >
      <fieldset
        className="grid min-w-0 gap-5 px-4 pt-4 pb-5 sm:px-6"
        disabled={handoff.saving || handoff.conflict}
      >
        <div
          className={cn(
            "flex items-start gap-3 rounded-xl border px-3 py-3.5 sm:px-4",
            enabled
              ? "border-brand-20 bg-brand-soft"
              : "border-line bg-subtle/45",
          )}
        >
          <span
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-lg",
              enabled
                ? "bg-brand-fill text-on-brand"
                : "bg-subtle text-muted-strong",
            )}
          >
            <Bell aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold">{t("handoffEnable")}</h3>
            <p className="mt-1 text-sm leading-5 wrap-anywhere text-ink-70">
              {t(
                configuration.on_manual_change
                  ? "handoffTriggerManual"
                  : "handoffTrigger",
                { name: stageName },
              )}
            </p>
          </div>
          <Switch
            checked={enabled}
            className="mt-0.5"
            label={t("handoffEnable")}
            onCheckedChange={(checked) => handoff.edit({ enabled: checked })}
          />
        </div>
        {enabled && (
          <div className="grid min-w-0 items-start gap-5 @min-[660px]/stage:grid-cols-[minmax(0,1fr)_minmax(15rem,0.53fr)]">
            <div className="grid min-w-0 gap-5">
              <div className="grid min-w-0 gap-2">
                <label
                  className="text-sm font-semibold"
                  htmlFor={`${id}-template`}
                >
                  {t("handoffTemplate")}
                </label>
                <textarea
                  className={cn(fieldClassName, "font-mono text-xs leading-5")}
                  id={`${id}-template`}
                  maxLength={3000}
                  onChange={(event) =>
                    handoff.edit({ template: event.target.value })
                  }
                  ref={templateField}
                  rows={9}
                  value={template}
                />
                <div
                  aria-label={t("handoffVariables")}
                  className="flex min-w-0 flex-wrap gap-1.5"
                  role="group"
                >
                  {variableNames.map((name) => (
                    <button
                      className="max-w-full cursor-pointer rounded-md border border-line bg-subtle/55 px-2 py-1 text-left font-mono text-xs wrap-anywhere text-muted-strong hover:bg-brand-soft hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      key={name}
                      onClick={() => insertVariable(name)}
                      type="button"
                    >
                      {`<${name}>`}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid min-w-0 gap-2">
                <label
                  className="text-sm font-semibold"
                  htmlFor={`${id}-summary`}
                >
                  {t("handoffSummaryInstructions")}
                </label>
                <textarea
                  className={fieldClassName}
                  id={`${id}-summary`}
                  maxLength={3000}
                  onChange={(event) =>
                    handoff.edit({ summary_instructions: event.target.value })
                  }
                  rows={3}
                  value={summary}
                />
              </div>
              <div className="divide-y divide-line rounded-xl border border-line">
                {handoffOptions.map(({ key, label, hint }) => (
                  <div
                    className="flex items-center justify-between gap-3 px-3.5 py-3"
                    key={key}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{t(label)}</p>
                      <p className="mt-1 text-xs leading-5 text-ink-70">
                        {t(hint)}
                      </p>
                    </div>
                    <Switch
                      checked={configuration[key]}
                      label={t(label)}
                      onCheckedChange={(checked) =>
                        handoff.edit({ [key]: checked })
                      }
                    />
                  </div>
                ))}
              </div>
              <section
                aria-labelledby={`${id}-delivery`}
                className="grid min-w-0 gap-2.5"
              >
                <h3 className="text-sm font-semibold" id={`${id}-delivery`}>
                  {t("handoffDelivery")}
                </h3>
                <div className="divide-y divide-line rounded-xl border border-line">
                  {deliveryChannels.map(({ key, label, icon: Icon }) => (
                    <div className="grid min-w-0 gap-3 px-3.5 py-3" key={key}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5 text-sm font-medium">
                          <Icon
                            aria-hidden="true"
                            className="size-4 shrink-0 text-muted"
                          />
                          {t(label)}
                        </div>
                        <Switch
                          checked={channels.includes(key)}
                          className="aria-[checked=false]:bg-ink-50"
                          label={t(label)}
                          onCheckedChange={(checked) =>
                            handoff.edit({
                              channels: checked
                                ? [...channels, key]
                                : channels.filter((channel) => channel !== key),
                            })
                          }
                        />
                      </div>
                      {key === "telegram" && channels.includes("telegram") && (
                        <div className="grid justify-items-start gap-1.5 text-xs leading-5 text-ink-70">
                          <p>{t("handoffTelegramRecipients")}</p>
                          <Link
                            className="rounded-sm font-medium text-brand-strong underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            rel="noopener"
                            target="_blank"
                            to={ROUTES.NOTIFICATION_SETTINGS}
                          >
                            {t("handoffTelegramSettings")}
                          </Link>
                        </div>
                      )}
                      {key === "email" && channels.includes("email") && (
                        <label className="grid min-w-0 gap-1.5 text-xs font-medium text-ink-70">
                          {t("handoffEmailSubject")}
                          <Input
                            className="min-h-9 px-3"
                            maxLength={240}
                            onChange={(event) =>
                              handoff.edit({
                                email_subject: event.target.value.replace(
                                  /[\p{Cc}\u2028\u2029]/gu,
                                  "",
                                ),
                              })
                            }
                            placeholder={defaultEmailSubject}
                            value={emailSubject}
                          />
                        </label>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <StatusHandoffMessagePreview
              emailSubject={emailSubject.trim() || defaultEmailSubject}
              message={message}
            />
          </div>
        )}
      </fieldset>
      {error && (
        <div className="flex flex-wrap items-center gap-2.5 px-4 pb-4 sm:px-6">
          <p className="text-sm text-danger" role="alert">
            {t(error)}
          </p>
          {handoff.conflict && (
            <Button
              disabled={handoff.reloading}
              onClick={() => void handoff.reload()}
              size="sm"
              variant="outline"
            >
              {t("handoffReload")}
            </Button>
          )}
        </div>
      )}
      <StatusEditorFooter
        busy={handoff.saving}
        dirty={handoff.dirty || handoff.conflict}
        disabled={Boolean(validation) || handoff.conflict}
        onCancel={
          handoff.conflict ? () => void handoff.reload() : handoff.reset
        }
        saved={handoff.saved}
      />
    </form>
  );
}
