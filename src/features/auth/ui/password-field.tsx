import { EyeOff } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { MaskIcon } from "@/shared/ui/mask-icon";

import eye from "../assets/eye.svg";
import { AuthField } from "./auth-field";

interface PasswordFieldProps {
  id: string;
  label: string;
  autoComplete: "current-password" | "new-password";
  error?: string;
  invalid?: boolean;
  hint?: string;
}

export function PasswordField(props: PasswordFieldProps) {
  const { t } = useTranslation("auth");
  const [isVisible, setIsVisible] = useState(false);

  return (
    <AuthField
      {...props}
      required
      trailing={
        <button
          aria-label={t(
            isVisible ? "common.hidePassword" : "common.showPassword",
          )}
          aria-pressed={isVisible}
          className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-r-[10px] text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
          onClick={() => setIsVisible((visible) => !visible)}
          type="button"
        >
          {isVisible ? (
            <EyeOff aria-hidden="true" className="size-5" />
          ) : (
            <MaskIcon className="size-5" src={eye} />
          )}
        </button>
      }
      type={isVisible ? "text" : "password"}
    />
  );
}
