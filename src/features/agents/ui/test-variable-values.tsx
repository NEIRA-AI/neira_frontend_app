import { Check, Plus, Trash2, X } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { testPromptVariableNames } from "./test-prompt-variables";

export function TestVariableValues({
  template,
  values,
  disabled,
  adding,
  onAddingChange,
  onChange,
}: {
  template: string;
  values: Record<string, string>;
  disabled: boolean;
  adding: boolean;
  onAddingChange: (adding: boolean) => void;
  onChange: (values: Record<string, string>) => void;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  const usedNames = testPromptVariableNames(template);
  const names = [...new Set([...Object.keys(values), ...usedNames])].sort();
  const [newName, setNewName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const valueRefs = useRef(new Map<string, HTMLTextAreaElement>());
  const focusValue = useRef<string | null>(null);
  const restoreAddFocus = useRef(false);
  useLayoutEffect(() => {
    if (adding) nameRef.current?.focus();
    else if (focusValue.current) {
      valueRefs.current.get(focusValue.current)?.focus();
      focusValue.current = null;
    } else if (restoreAddFocus.current) {
      addRef.current?.focus();
      restoreAddFocus.current = false;
    }
  }, [adding, values]);

  function addValue() {
    const name = newName.trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]{0,63}$/.test(name)) {
      setNameError(t("variables.nameHint"));
      return;
    }
    if (names.includes(name)) {
      setNameError(t("testSessions.variableExists"));
      return;
    }
    focusValue.current = name;
    onChange({ ...values, [name]: "" });
    onAddingChange(false);
    setNewName("");
    setNameError(null);
  }

  return (
    <section
      className="mt-5 border-t border-line pt-4"
      aria-labelledby={`${id}-title`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold" id={`${id}-title`}>
          {t("testSessions.variables")}
        </h4>
        <Button
          ref={addRef}
          className="min-h-8 gap-1 px-1 text-xs text-brand"
          disabled={disabled || adding}
          onClick={() => {
            setNewName("");
            setNameError(null);
            onAddingChange(true);
          }}
          variant="ghost"
        >
          <Plus aria-hidden="true" className="size-3.5" />
          {t("testSessions.addVariable")}
        </Button>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-strong">
        {t(
          names.length
            ? "testSessions.variableHint"
            : "testSessions.noVariables",
        )}
      </p>
      {adding && (
        <div
          className="mt-3"
          data-test-variable-editor
          onKeyDownCapture={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              restoreAddFocus.current = true;
              onAddingChange(false);
            }
          }}
        >
          <label
            className="mb-1 block text-xs font-medium"
            htmlFor={`${id}-new`}
          >
            {t("testSessions.variableName")}
          </label>
          <div className="flex gap-1">
            <Input
              aria-describedby={nameError ? `${id}-error` : undefined}
              aria-invalid={Boolean(nameError)}
              className="min-h-9 min-w-0 rounded-lg px-2 text-xs"
              disabled={disabled}
              id={`${id}-new`}
              maxLength={64}
              onChange={(event) => {
                setNewName(event.target.value);
                setNameError(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addValue();
                } else if (event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  restoreAddFocus.current = true;
                  onAddingChange(false);
                }
              }}
              placeholder="contact_name"
              ref={nameRef}
              value={newName}
            />
            <Button
              aria-label={t("testSessions.addVariable")}
              className="size-9 shrink-0 p-0"
              disabled={disabled || !newName.trim()}
              onClick={addValue}
              variant="ghost"
            >
              <Check aria-hidden="true" className="size-4" />
            </Button>
            <Button
              aria-label={t("cancel")}
              className="size-9 shrink-0 p-0 text-muted-strong"
              disabled={disabled}
              onClick={() => {
                restoreAddFocus.current = true;
                onAddingChange(false);
              }}
              variant="ghost"
            >
              <X aria-hidden="true" className="size-4" />
            </Button>
          </div>
          {nameError && (
            <p
              className="mt-1 text-xs leading-5 text-danger"
              id={`${id}-error`}
              role="alert"
            >
              {nameError}
            </p>
          )}
        </div>
      )}
      {names.map((name) => (
        <div className="mt-3" key={name}>
          <div className="flex items-center gap-2">
            <label
              className="min-w-0 flex-1 break-words text-xs font-medium"
              htmlFor={`${id}-${name}`}
            >{`{{${name}}}`}</label>
            {usedNames.includes(name) ? (
              <span className="shrink-0 text-xs text-muted-strong">
                {t("testSessions.requiredVariable")}
              </span>
            ) : (
              <Button
                aria-label={t("testSessions.removeVariable", { name })}
                className="size-7 shrink-0 p-0 text-muted-strong hover:text-danger"
                disabled={disabled || adding}
                onClick={() => {
                  addRef.current?.focus();
                  const next = { ...values };
                  delete next[name];
                  onChange(next);
                }}
                variant="ghost"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
              </Button>
            )}
          </div>
          <textarea
            className="mt-1 min-h-16 w-full resize-y rounded-lg border border-line bg-subtle px-3 py-2 text-sm text-ink outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20 disabled:opacity-50"
            disabled={disabled || adding}
            id={`${id}-${name}`}
            onChange={(event) =>
              onChange({ ...values, [name]: event.target.value })
            }
            ref={(element) => {
              if (element) valueRefs.current.set(name, element);
              else valueRefs.current.delete(name);
            }}
            rows={2}
            value={values[name] ?? ""}
          />
        </div>
      ))}
    </section>
  );
}
