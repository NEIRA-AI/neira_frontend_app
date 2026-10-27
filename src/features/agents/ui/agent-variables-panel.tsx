import { CircleHelp } from "lucide-react";
import { useTranslation } from "react-i18next";

import addIcon from "../assets/editor-plus.svg";

export function AgentVariablesPanel() {
  const { t } = useTranslation("agents");

  return (
    <section
      aria-labelledby="agent-variables-title"
      className="rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          className="inline-flex items-center gap-2 text-base font-semibold text-ink"
          id="agent-variables-title"
        >
          {t("detail.variablesTitle")}
          <CircleHelp aria-hidden="true" className="size-4 text-muted" />
        </h2>
        <button
          className="inline-flex shrink-0 items-center gap-1 text-sm text-brand disabled:cursor-not-allowed disabled:opacity-60"
          disabled
          title={t("detail.variablesAddUnavailable")}
          type="button"
        >
          <img alt="" aria-hidden="true" className="size-5" src={addIcon} />
          {t("detail.variablesAdd")}
        </button>
      </div>
      <div className="mt-4 rounded-xl border border-dashed border-line px-5 py-6 text-center text-sm text-muted">
        {t("detail.variablesEmpty")}
      </div>
    </section>
  );
}
