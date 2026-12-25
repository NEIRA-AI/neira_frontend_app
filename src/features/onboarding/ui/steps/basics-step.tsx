import { CheckCircle, Phone, Robot, type Icon } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import {
  AGENT_TASKS,
  ONBOARDING_LIMITS,
  type AgentTask,
} from "../../model/constants";
import { AgentPreviewCard } from "../agent-preview-card";
import { Field } from "../form-parts";
import { Button, Input } from "../kit";
import { OptionChips } from "../option-chips";
import { SplitLayout } from "../split-layout";
import { TaskGoals } from "../task-goals";

const CHANNEL_TYPES: {
  type: "chat" | "calls";
  icon: Icon;
  available: boolean;
}[] = [
  { type: "chat", icon: Robot, available: true },
  { type: "calls", icon: Phone, available: false },
];

export function BasicsStep({
  defaultName,
  defaultTasks,
  onSubmit,
}: {
  defaultName: string;
  defaultTasks: AgentTask[];
  onSubmit: (values: { agentName: string; agentTasks: AgentTask[] }) => void;
}) {
  const { t } = useTranslation("onboarding");
  const [name, setName] = useState(defaultName);
  const [tasks, setTasks] = useState(defaultTasks);
  const [errors, setErrors] = useState<{ name?: string; tasks?: string }>({});
  const agentName = name.trim();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = {
      name: !agentName
        ? t("validation.required")
        : agentName.length > ONBOARDING_LIMITS.agentName
          ? t("validation.tooLong")
          : undefined,
      tasks: tasks.length ? undefined : t("basics.validation.taskRequired"),
    };
    setErrors(next);
    if (next.name || next.tasks) return;
    onSubmit({ agentName, agentTasks: tasks });
  }

  return (
    <SplitLayout
      aside={
        <AgentPreviewCard
          description={
            <TaskGoals
              placeholder={t("basics.preview.descriptionPlaceholder")}
              tasks={tasks}
            />
          }
          name={agentName || t("basics.preview.namePlaceholder")}
        />
      }
      description={t("basics.description")}
      footer={
        <Button className="w-full" type="submit">
          {t("next")}
        </Button>
      }
      onSubmit={submit}
      step="basics"
      title={t("basics.title")}
    >
      <Field
        error={errors.name}
        htmlFor="onboarding-agent-name"
        label={t("basics.nameLabel")}
      >
        <Input
          autoComplete="off"
          id="onboarding-agent-name"
          onChange={(event) => setName(event.target.value)}
          placeholder={t("basics.namePlaceholder")}
          value={name}
        />
      </Field>

      <Field label={t("basics.typeLabel")}>
        <div className="grid grid-cols-2 gap-2">
          {CHANNEL_TYPES.map(({ type, icon: TypeIcon, available }) => (
            <div
              aria-disabled={!available}
              className={cn(
                "flex h-12 items-center gap-2.5 rounded-xl border px-3 text-sm",
                available
                  ? "border-[#A670F8] bg-[#A670F8]/12"
                  : "border-transparent bg-ob-disabled text-ob-muted",
              )}
              key={type}
            >
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-md",
                  available
                    ? "bg-[#A670F8]/25 text-[#B78BFF]"
                    : "bg-ob-field opacity-60",
                )}
              >
                <TypeIcon className="size-3.5" weight="duotone" />
              </span>
              <span className="flex-1 font-medium">
                {t(`basics.types.${type}`)}
              </span>
              {available ? (
                <CheckCircle className="size-5 text-[#B78BFF]" weight="fill" />
              ) : (
                <span className="rounded-md bg-[#A670F8]/20 px-1.5 py-0.5 text-[10px] font-medium text-[#B78BFF]">
                  {t("basics.soon")}
                </span>
              )}
            </div>
          ))}
        </div>
      </Field>

      <Field
        error={errors.tasks}
        hint={t("basics.taskHint")}
        label={t("basics.taskLabel")}
      >
        <OptionChips
          ariaLabel={t("basics.taskLabel")}
          getLabel={(value) => t(`basics.tasks.${value}`)}
          onChange={setTasks}
          options={AGENT_TASKS}
          size="sm"
          value={tasks}
        />
      </Field>
    </SplitLayout>
  );
}
