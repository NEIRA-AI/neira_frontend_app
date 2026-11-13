import { Bell, Mail, Send, UserRound, UsersRound } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Switch } from "@/shared/ui/switch";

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
  status_explanation: "handoffSampleExplanation",
  custom_summary: "handoffSampleSummary",
} as const;

const variableNames = ["status_name", ...Object.keys(sampleKeys)];

const deliveryChannels = [
  { key: "telegram", label: "handoffTelegram", icon: Send },
  { key: "email", label: "handoffEmail", icon: Mail },
  { key: "inApp", label: "handoffInApp", icon: Bell },
] as const;

const defaultDelivery = { telegram: false, email: false, inApp: true };
const telegramDestinations = [
  { key: "personal", label: "handoffPersonal", icon: UserRound },
  { key: "group", label: "handoffGroup", icon: UsersRound },
] as const;

const fieldClassName =
  "block w-full resize-y rounded-xl border border-line bg-surface px-3 py-2.5 text-sm leading-6 text-ink outline-none focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15";

export function StatusHandoffPreview({ stageName }: { stageName: string }) {
  const { t } = useTranslation("funnels");
  const id = useId();
  const templateField = useRef<HTMLTextAreaElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [delivery, setDelivery] = useState(defaultDelivery);
  const [destination, setDestination] = useState<"personal" | "group">(
    "personal",
  );
  const [emailSubjectDraft, setEmailSubjectDraft] = useState<string | null>(
    null,
  );
  const [templateDraft, setTemplateDraft] = useState<string | null>(null);
  const [summaryDraft, setSummaryDraft] = useState<string | null>(null);
  const [repeat, setRepeat] = useState(false);
  const [pause, setPause] = useState(false);
  const template = templateDraft ?? t("handoffTemplateDefault");
  const summary = summaryDraft ?? t("handoffSummaryDefault");
  const defaultEmailSubject = t("handoffEmailSubjectDefault", {
    name: stageName,
  });
  const emailSubject = emailSubjectDraft ?? defaultEmailSubject;
  const dirty =
    enabled ||
    deliveryChannels.some(
      ({ key }) => delivery[key] !== defaultDelivery[key],
    ) ||
    destination !== "personal" ||
    emailSubject !== defaultEmailSubject ||
    repeat ||
    pause ||
    template !== t("handoffTemplateDefault") ||
    summary !== t("handoffSummaryDefault");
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
    setTemplateDraft(
      template.slice(0, selectionStart) + token + template.slice(selectionEnd),
    );
    requestAnimationFrame(() => {
      field.focus({ preventScroll: true });
      const end = selectionStart + token.length;
      field.setSelectionRange(end, end);
    });
  }

  function reset() {
    setEnabled(false);
    setDelivery(defaultDelivery);
    setDestination("personal");
    setEmailSubjectDraft(null);
    setTemplateDraft(null);
    setSummaryDraft(null);
    setRepeat(false);
    setPause(false);
  }

  return (
    <>
      <div className="grid gap-5 px-4 pt-3 pb-5 sm:px-6">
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
              {t("handoffTrigger", { name: stageName })}
            </p>
          </div>
          <Switch
            checked={enabled}
            className="mt-0.5"
            label={t("handoffEnable")}
            onCheckedChange={setEnabled}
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
                  onChange={(event) => setTemplateDraft(event.target.value)}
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
                  onChange={(event) => setSummaryDraft(event.target.value)}
                  rows={3}
                  value={summary}
                />
              </div>
              <div className="divide-y divide-line rounded-xl border border-line">
                <div className="flex items-start justify-between gap-3 px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      {t("handoffRepeat")}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-ink-70">
                      {t("handoffRepeatHint")}
                    </p>
                  </div>
                  <Switch
                    checked={repeat}
                    label={t("handoffRepeat")}
                    onCheckedChange={setRepeat}
                  />
                </div>
                <div className="flex items-start justify-between gap-3 px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{t("handoffPause")}</p>
                    <p className="mt-1 text-xs leading-5 text-ink-70">
                      {t("handoffPauseHint")}
                    </p>
                  </div>
                  <Switch
                    checked={pause}
                    label={t("handoffPause")}
                    onCheckedChange={setPause}
                  />
                </div>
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
                          checked={delivery[key]}
                          className="aria-[checked=false]:bg-ink-50"
                          label={t(label)}
                          onCheckedChange={(checked) =>
                            setDelivery((current) => ({
                              ...current,
                              [key]: checked,
                            }))
                          }
                        />
                      </div>
                      {key === "telegram" && delivery.telegram && (
                        <fieldset className="min-w-0">
                          <legend className="mb-2 text-xs font-medium text-ink-70">
                            {t("handoffDestination")}
                          </legend>
                          <div className="flex flex-wrap gap-2">
                            {telegramDestinations.map(
                              ({
                                key: chat,
                                label: chatLabel,
                                icon: ChatIcon,
                              }) => (
                                <Button
                                  aria-pressed={destination === chat}
                                  className="max-w-full"
                                  key={chat}
                                  onClick={() => setDestination(chat)}
                                  size="sm"
                                  variant={
                                    destination === chat
                                      ? "secondary"
                                      : "outline"
                                  }
                                >
                                  <ChatIcon
                                    aria-hidden="true"
                                    className="size-4 shrink-0"
                                  />
                                  {t(chatLabel)}
                                </Button>
                              ),
                            )}
                          </div>
                        </fieldset>
                      )}
                      {key === "email" && delivery.email && (
                        <label className="grid min-w-0 gap-1.5 text-xs font-medium text-ink-70">
                          {t("handoffEmailSubject")}
                          <Input
                            className="min-h-9 px-3"
                            onChange={(event) =>
                              setEmailSubjectDraft(event.target.value)
                            }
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
              emailSubject={emailSubject}
              message={message}
              telegramGroup={destination === "group"}
            />
          </div>
        )}
      </div>
      <StatusEditorFooter dirty={dirty} onCancel={reset} preview />
    </>
  );
}
