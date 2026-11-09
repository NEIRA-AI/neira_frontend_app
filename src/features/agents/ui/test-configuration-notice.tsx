import { useTranslation } from "react-i18next";
import type { TestConfigurationEventRead } from "../api/agent-test-api";
import type { ModelOption } from "./model-configuration";

export function TestConfigurationNotice({
  event,
  models,
}: {
  event: TestConfigurationEventRead;
  models: ModelOption[];
}) {
  const { t } = useTranslation("agents");
  const modelName = (id: string | null | undefined) =>
    models.find((model) => model.id === id)?.label ?? id;
  return (
    <div className="px-3 py-1" role="note">
      <ul className="space-y-1 text-center text-xs leading-5 text-muted-strong">
        {event.changes.map((change, index) => (
          <li
            className="break-words"
            key={`${change.kind}-${change.name ?? index}`}
          >
            {change.kind === "model"
              ? t("testSessions.modelChanged", {
                  before: modelName(change.before),
                  after: modelName(change.after),
                })
              : change.kind === "parameters"
                ? t("testSessions.parametersChanged")
                : change.kind === "buffering"
                  ? t("testSessions.bufferingChanged")
                  : change.kind === "tools"
                    ? t("testSessions.toolsChanged")
                    : change.kind === "variable"
                      ? t("testSessions.variableChanged", {
                          name: `{{${change.name}}}`,
                        })
                      : change.before === change.after
                        ? t("testSessions.promptRefreshed", {
                            number: change.after,
                          })
                        : t("testSessions.promptChanged", {
                            before: change.before,
                            after: change.after,
                          })}
          </li>
        ))}
      </ul>
    </div>
  );
}
