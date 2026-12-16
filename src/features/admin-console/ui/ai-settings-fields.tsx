import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";

import { Input } from "@/shared/ui/input";
import { Select, type SelectOption } from "@/shared/ui/select";

import type { AIModel } from "../api/ai-settings-api";

export function SettingField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: (props: { id: string; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="min-w-0 space-y-1.5">
      <label className="block text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      {children({ id, "aria-describedby": hintId })}
      {hint && (
        <p className="text-xs leading-5 text-muted" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function SettingNumber({
  label,
  hint,
  defaultValue,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "defaultValue"> & {
  label: string;
  hint?: string;
  defaultValue?: number | null;
}) {
  return (
    <SettingField label={label} hint={hint}>
      {(field) => (
        <Input
          className="min-h-10 px-3 tabular-nums"
          defaultValue={defaultValue ?? ""}
          type="number"
          {...field}
          {...props}
        />
      )}
    </SettingField>
  );
}

type SettingSelectProps = {
  label: string;
  hint?: string;
  options: readonly SelectOption[];
  name?: string;
  required?: boolean;
  disabled?: boolean;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
};

export function SettingSelect({
  label,
  hint,
  options,
  defaultValue,
  value,
  onValueChange,
  ...props
}: SettingSelectProps) {
  const [selected, setSelected] = useState(
    defaultValue ?? options[0]?.value ?? "",
  );
  const current = value ?? selected;

  return (
    <SettingField label={label} hint={hint}>
      {(field) => (
        <Select
          {...field}
          {...props}
          ariaLabel={label}
          className="w-full min-w-0 [&>span:first-child]:truncate"
          contentClassName="max-h-[min(20rem,var(--radix-select-content-available-height))] w-(--radix-select-trigger-width) overflow-y-auto"
          onValueChange={(next) => {
            if (next === current) return;
            if (value === undefined) setSelected(next);
            onValueChange?.(next);
          }}
          options={options}
          placeholder={options.find((option) => option.value === "")?.label}
          value={current}
        />
      )}
    </SettingField>
  );
}

export function SettingModel({
  models,
  emptyLabel,
  defaultValue,
  value,
  onValueChange,
  ...props
}: Omit<SettingSelectProps, "options"> & {
  models: AIModel[];
  emptyLabel?: string;
}) {
  const { t } = useTranslation("adminConsole");
  const [selected, setSelected] = useState(defaultValue ?? "");
  const current = value ?? selected;
  const hasMissingCurrent =
    current && !models.some((model) => model.id === current);
  return (
    <SettingSelect
      {...props}
      onValueChange={(next) => {
        if (value === undefined) setSelected(next);
        onValueChange?.(next);
      }}
      options={[
        {
          value: "",
          label: emptyLabel ?? t("ai.chooseModel"),
          disabled: !emptyLabel,
        },
        ...(hasMissingCurrent
          ? [
              {
                value: current,
                label: t("ai.currentModelUnavailable", { model: current }),
              },
            ]
          : []),
        ...models.map((model) => {
          const name = model.effective_label ?? model.label;
          return {
            value: model.id,
            label: `${model.provider} / ${name}`,
            textValue: name,
          };
        }),
      ]}
      value={current}
    />
  );
}

export function SettingBoolean({
  label,
  hint,
  defaultValue,
  name,
  allowLabel,
  denyLabel,
}: {
  label: string;
  hint: string;
  defaultValue?: boolean | null;
  name: string;
  allowLabel: string;
  denyLabel: string;
}) {
  const { t } = useTranslation("adminConsole");
  const [value, setValue] = useState(
    defaultValue == null ? "default" : String(defaultValue),
  );

  return (
    <SettingField label={label} hint={hint}>
      {(field) => (
        <Select
          {...field}
          ariaLabel={label}
          className="w-full min-w-0 [&>span:first-child]:truncate"
          contentClassName="max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-y-auto"
          name={name}
          onValueChange={setValue}
          options={[
            { value: "default", label: t("ai.routeAuto") },
            { value: "true", label: allowLabel },
            { value: "false", label: denyLabel },
          ]}
          value={value}
        />
      )}
    </SettingField>
  );
}
