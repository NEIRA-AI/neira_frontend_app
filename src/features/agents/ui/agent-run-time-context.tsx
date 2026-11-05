import { useTranslation } from "react-i18next";

import type { AgentRunRead } from "../api/agent-test-api";

function formatTime(value: string, locale: string) {
  try {
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
    // Keep the server's wall-clock result; browser time-zone databases can differ.
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "long",
      ...(dateOnly ? {} : { timeStyle: "medium" as const }),
      timeZone: "UTC",
    }).format(
      new Date(
        dateOnly
          ? `${value}T00:00:00Z`
          : `${value.replace(/(?:Z|[+-]\d{2}:\d{2}(?::\d{2})?)$/, "")}Z`,
      ),
    );
  } catch {
    return value;
  }
}

export function AgentRunTimeContext({
  context,
}: {
  context: NonNullable<AgentRunRead["time_context"]>;
}) {
  const { t, i18n } = useTranslation("agents");
  const locale = i18n.resolvedLanguage ?? "ru";
  const source =
    context.timezone_source === "operation"
      ? "chat.timeSourceOperation"
      : context.timezone_source === "agent"
        ? "chat.timeSourceAgent"
        : "chat.timeSourceWorkspace";

  return (
    <section className="rounded-xl border border-line p-4">
      <h3 className="text-sm font-semibold">{t("chat.timeContextTitle")}</h3>
      <dl className="mt-3 space-y-3 text-sm">
        <div>
          <dt className="text-xs text-muted">{t("chat.timeAtRun")}</dt>
          <dd className="mt-1 tabular-nums">
            {formatTime(context.observed_at_local, locale)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">{t("chat.timeAtMessage")}</dt>
          <dd className="mt-1 tabular-nums">
            {formatTime(context.message_at_local, locale)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">{t(source)}</dt>
          <dd className="mt-1 break-words">{context.timezone}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs leading-5 text-muted">
        {t("chat.timeContextDescription")}
      </p>
    </section>
  );
}

export function AgentRunToolResult({
  details,
}: {
  details: Record<string, unknown>;
}) {
  const { t, i18n } = useTranslation("agents");
  const result = details.result;
  if (!result || typeof result !== "object" || Array.isArray(result))
    return null;
  const values = result as Record<string, unknown>;
  if (values.error) {
    return (
      <p className="mt-2 text-xs text-danger">{t("chat.timeToolError")}</p>
    );
  }
  if (values.empty === true) {
    return (
      <p className="mt-2 text-xs text-muted">{t("chat.timeEmptyPeriod")}</p>
    );
  }
  const timezone =
    typeof values.timezone === "string" ? values.timezone : "UTC";
  const locale = i18n.resolvedLanguage ?? "ru";
  const date =
    typeof values.datetime === "string"
      ? values.datetime
      : typeof values.date === "string"
        ? values.date
        : null;
  const first =
    typeof values.first_date === "string" ? values.first_date : null;
  const last = typeof values.last_date === "string" ? values.last_date : null;
  const text = date
    ? formatTime(date, locale)
    : first && last
      ? first === last
        ? formatTime(first, locale)
        : `${formatTime(first, locale)} — ${formatTime(last, locale)}`
      : null;
  if (!text) return null;

  return (
    <div className="mt-2 text-sm">
      <p className="break-words tabular-nums">{text}</p>
      <p className="mt-1 break-words text-xs text-muted">{timezone}</p>
      {Array.isArray(values.adjustments) &&
        values.adjustments.includes("day_clamped_to_month_end") && (
          <p className="mt-1 text-xs text-muted">
            {t("chat.timeMonthEndAdjustment")}
          </p>
        )}
    </div>
  );
}
