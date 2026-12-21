import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

import { Input } from "@/shared/ui/input";

export function WazzupKeyField({
  label,
  placeholder,
  value,
  disabled,
  describedBy,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  disabled: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation("channels");
  const [visible, setVisible] = useState(false);
  const id = useId();
  const Icon = visible ? EyeOff : Eye;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <Input
          aria-describedby={describedBy}
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          className="pr-12"
          disabled={disabled}
          id={id}
          maxLength={4096}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required
          type={visible ? "text" : "password"}
          value={value}
        />
        <button
          aria-controls={id}
          aria-label={t(visible ? "wazzupHideKey" : "wazzupShowKey")}
          className="absolute inset-y-1 right-1 grid w-10 place-items-center rounded-lg text-muted hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          disabled={disabled}
          onClick={() => setVisible((shown) => !shown)}
          type="button"
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
