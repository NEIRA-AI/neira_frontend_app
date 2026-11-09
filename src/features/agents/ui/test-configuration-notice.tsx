import { useTranslation } from "react-i18next";
import type { TestConfigurationEventRead } from "../api/agent-test-api";
import type { ModelOption } from "./model-configuration";

export function TestConfigurationNotice({
  events,
  models,
}: {
  events: TestConfigurationEventRead[];
  models: ModelOption[];
}) {
  const { t } = useTranslation("agents");
  const modelName = (id: string | null | undefined) =>
    models.find((model) => model.id === id)?.label ?? id;
  const changes = events.flatMap((event) =>
    event.changes.map((change, index) => ({
      change,
      key: `${event.id}-${index}`,
    })),
  );
  if (changes.length === 0) return null;

  return (
    <div className="px-3 py-2" role="note">
      <ul className="flex flex-col gap-2 text-center text-xs leading-5 text-muted-strong">
        {changes.map(({ change, key }) => (
          <li className="break-words text-balance" key={key}>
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
