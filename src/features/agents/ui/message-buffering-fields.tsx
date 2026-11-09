import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Switch } from "@/shared/ui/switch";

import type { MessageBufferingDraft } from "./message-buffering";

export function MessageBufferingFields({
  value,
  onChange,
  disabled = false,
  actions,
}: {
  value: MessageBufferingDraft;
  onChange: (value: MessageBufferingDraft) => void;
  disabled?: boolean;
  actions?: ReactNode;
}) {
  const { t } = useTranslation("agents");
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const validWait =
    /^\d+$/.test(value.wait) &&
    Number(value.wait) >= 1 &&
    Number(value.wait) <= 60;
  const validMaximum =
    /^\d+$/.test(value.maximum) &&
    Number(value.maximum) >= 0 &&
    Number(value.maximum) <= 15;
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h3 className="min-w-0 text-sm font-medium">
          {t("replySettings.buffering")}
        </h3>
        <div className="flex shrink-0 items-center gap-2">
          <Switch
            checked={value.enabled}
            disabled={disabled}
            label={t("replySettings.buffering")}
            onCheckedChange={(enabled) => onChange({ ...value, enabled })}
          />
          <Button
            aria-controls={`${id}-intervals`}
            aria-expanded={expanded}
            aria-label={t(
              expanded
                ? "replySettings.collapseIntervals"
                : "replySettings.expandIntervals",
            )}
            className="size-9 shrink-0 px-0"
            onClick={() => setExpanded(!expanded)}
            size="sm"
            variant="ghost"
          >
            {expanded ? (
              <ChevronUp aria-hidden="true" className="size-4" />
            ) : (
              <ChevronDown aria-hidden="true" className="size-4" />
            )}
          </Button>
        </div>
      </div>
      {expanded && (
        <div className="@container mt-4">
          <div className="grid grid-cols-1 gap-x-6 gap-y-1 @[32rem]:grid-cols-[minmax(0,28rem)_minmax(max-content,1fr)]">
            <div
              aria-label={t("replySettings.intervals")}
              className="row-span-3 grid min-w-0 grid-cols-2 grid-rows-subgrid gap-x-4 sm:gap-x-6"
              id={`${id}-intervals`}
              role="group"
            >
              <div className="contents">
                <label
                  className="col-start-1 row-start-1 self-end text-sm font-medium"
                  htmlFor={`${id}-wait`}
                >
                  {t("replySettings.waitLabel")}
                </label>
                <div className="relative col-start-1 row-start-2 w-28 max-w-full">
                  <Input
                    disabled={disabled || !value.enabled}
                    aria-describedby={
                      !validWait ? `${id}-wait-hint` : undefined
                    }
                    aria-invalid={!validWait}
                    className="min-h-10 min-w-0 pl-3 pr-12 tabular-nums"
                    id={`${id}-wait`}
                    inputMode="numeric"
                    min={1}
                    max={60}
                    step={1}
                    type="number"
                    value={value.wait}
                    onChange={(event) =>
                      onChange({ ...value, wait: event.target.value })
                    }
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-strong">
                    {t("replySettings.seconds")}
                  </span>
                </div>
                {!validWait && (
                  <p
                    className="col-start-1 row-start-3 text-xs leading-5 text-danger"
                    id={`${id}-wait-hint`}
                  >
                    {t("replySettings.waitError")}
                  </p>
                )}
              </div>
              <div className="contents">
                <label
                  className="col-start-2 row-start-1 self-end text-sm font-medium"
                  htmlFor={`${id}-maximum`}
                >
                  {t("replySettings.maximumLabel")}
                </label>
                <div className="relative col-start-2 row-start-2 w-28 max-w-full">
                  <Input
                    disabled={disabled || !value.enabled}
                    aria-describedby={
                      !validMaximum ? `${id}-maximum-hint` : undefined
                    }
                    aria-invalid={!validMaximum}
                    className="min-h-10 min-w-0 pl-3 pr-12 tabular-nums"
                    id={`${id}-maximum`}
                    inputMode="numeric"
                    min={0}
                    max={15}
                    step={1}
                    type="number"
                    value={value.maximum}
                    onChange={(event) =>
                      onChange({ ...value, maximum: event.target.value })
                    }
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-strong">
                    {t("replySettings.minutes")}
                  </span>
                </div>
                {!validMaximum && (
                  <p
                    className="col-start-2 row-start-3 text-xs leading-5 text-danger"
                    id={`${id}-maximum-hint`}
                  >
                    {t("replySettings.maximumError")}
                  </p>
                )}
              </div>
            </div>
            {actions && (
              <div className="row-start-4 mt-3 flex justify-end @[32rem]:col-start-2 @[32rem]:row-start-2 @[32rem]:mt-0">
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
