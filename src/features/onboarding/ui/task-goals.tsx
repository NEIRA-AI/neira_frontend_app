import { useTranslation } from "react-i18next";

import type { AgentTask } from "../model/constants";

export function TaskGoals({
  tasks,
  placeholder,
}: {
  tasks: AgentTask[];
  placeholder: string;
}) {
  const { t } = useTranslation("onboarding");

  const [first] = tasks;
  if (!first) return <p>{placeholder}</p>;
  if (tasks.length === 1) return <p>{t(`basics.preview.tasks.${first}`)}</p>;

  return (
    <ul className="list-disc space-y-1 pl-4">
      {tasks.map((task) => (
        <li key={task}>{t(`basics.preview.tasks.${task}`)}</li>
      ))}
    </ul>
  );
}
