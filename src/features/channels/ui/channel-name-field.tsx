import { useTranslation } from "react-i18next";

import { Input } from "@/shared/ui/input";

export function ChannelNameField({
  disabled,
  invalid,
  isHh,
  onChange,
  value,
}: {
  disabled: boolean;
  invalid: boolean;
  isHh: boolean;
  onChange: (value: string) => void;
  value: string;
}) {
  const { t } = useTranslation("channels");
  return (
    <div>
      <label className="mb-2 block text-sm font-medium" htmlFor="channel-name">
        {t("channelName")}
      </label>
      <Input
        aria-invalid={invalid}
        autoComplete="off"
        className="border-transparent bg-subtle"
        disabled={disabled}
        id="channel-name"
        maxLength={120}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t(isHh ? "hhNamePlaceholder" : "namePlaceholder")}
        value={value}
      />
      {invalid && (
        <p className="mt-1.5 text-sm text-danger" role="alert">
          {t("requiredName")}
        </p>
      )}
    </div>
  );
}
