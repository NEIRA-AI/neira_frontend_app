import { Check, Pencil } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/cn";

import {
  testPromptVariableNames,
  testPromptVariableValues,
} from "./test-prompt-variables";
import { VariableHelp } from "./variable-help";

function TestVariableValue({
  name,
  value,
  disabled,
  onChange,
}: {
  name: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation("agents");
  const [editing, setEditing] = useState(false);
  const original = useRef(value);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const editRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  useLayoutEffect(() => {
    if (editing && inputRef.current) {
      const input = inputRef.current;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (restoreFocus.current) {
      editRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [editing]);

  function finish() {
    restoreFocus.current = true;
    setEditing(false);
  }

  return (
    <div className="flex min-w-0 items-center gap-2 py-2.5">
      <code
        className="min-w-0 max-w-[40%] shrink-0 truncate text-xs text-brand"
        title={`{{${name}}}`}
      >{`{{${name}}}`}</code>
      <span aria-hidden="true" className="text-sm text-muted-strong">
        —
      </span>
      {editing ? (
        <textarea
          aria-label={`{{${name}}}`}
          className="min-h-8 min-w-0 flex-1 resize-none border-0 border-b border-line bg-transparent py-1.5 text-sm leading-5 text-ink caret-brand outline-none placeholder:text-muted-strong focus-visible:border-brand disabled:opacity-50"
          data-test-variable-editor
          disabled={disabled}
          onBlur={(event) => {
            if (
              !event.currentTarget.parentElement?.contains(event.relatedTarget)
            )
              setEditing(false);
          }}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              onChange(original.current);
              finish();
            } else if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              finish();
            }
          }}
          placeholder={t("variables.emptyValue")}
          ref={inputRef}
          rows={Math.min(4, value.split("\n").length)}
          value={value}
        />
      ) : (
        <span
          className={cn(
            "min-w-0 flex-1 truncate text-sm leading-5",
            value ? "text-ink" : "text-muted-strong",
          )}
          title={value || undefined}
        >
          {value || t("variables.emptyValue")}
        </span>
      )}
      {editing ? (
        <Button
          aria-label={t("testSessions.finishVariableEdit", { name })}
          className="size-8 shrink-0 p-0 text-brand"
          disabled={disabled}
          onClick={finish}
          variant="ghost"
        >
          <Check aria-hidden="true" className="size-4" />
        </Button>
      ) : (
        <Button
          aria-label={t("testSessions.editVariable", { name })}
          className="size-8 shrink-0 p-0 text-muted-strong"
          disabled={disabled}
          onClick={() => {
            original.current = value;
            setEditing(true);
          }}
          ref={editRef}
          variant="ghost"
        >
          <Pencil aria-hidden="true" className="size-4" />
        </Button>
      )}
    </div>
  );
}

export function TestVariableValues({
  template,
  values,
  disabled,
  onChange,
}: {
  template: string;
  values: Record<string, string>;
  disabled: boolean;
  onChange: (values: Record<string, string>) => void;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  const names = testPromptVariableNames(template);

  return (
    <section className="mt-4" aria-labelledby={`${id}-title`}>
      <div className="flex items-center gap-1">
        <h4 className="text-sm font-semibold" id={`${id}-title`}>
          {t("testSessions.variables")}
        </h4>
        <VariableHelp label={t("variables.help")}>
          {t("testSessions.variableHint")}
        </VariableHelp>
      </div>
      {names.length === 0 ? (
        <p className="mt-3 text-xs leading-5 text-muted-strong">
          {t("testSessions.noVariables")}
        </p>
      ) : (
        <div className="mt-2 divide-y divide-line">
          {names.map((name) => (
            <TestVariableValue
              key={name}
              name={name}
              value={values[name] ?? ""}
              disabled={disabled}
              onChange={(value) =>
                onChange({
                  ...testPromptVariableValues(template, values),
                  [name]: value,
                })
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
