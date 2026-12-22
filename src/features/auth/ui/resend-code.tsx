import { useTranslation } from "react-i18next";

import { authLinkClassName } from "./auth-link";

interface ResendCodeProps {
  cooldown: number;
  disabled: boolean;
  hourlyLimit?: boolean;
  error: "resendFailed" | "tryLater" | null;
  onResend: () => void;
}

export function ResendCode({
  cooldown,
  disabled,
  hourlyLimit,
  error,
  onResend,
}: ResendCodeProps) {
  const { t } = useTranslation("auth");
  const time = `${Math.floor(cooldown / 60)}:${String(cooldown % 60).padStart(2, "0")}`;

  return (
    <>
      {cooldown > 0 ? (
        <p className="text-ink-70 tabular-nums">
          {hourlyLimit && <>{t("verify.resendHourlyLimit")} </>}
          {t("verify.resendIn", { time })}
        </p>
      ) : (
        <button
          className={authLinkClassName}
          disabled={disabled}
          onClick={onResend}
          type="button"
        >
          {t("verify.resend")}
        </button>
      )}
      {error && (
        <p className="text-xs text-danger" role="alert">
          {t(error === "tryLater" ? "common.tryLater" : "verify.resendFailed")}
        </p>
      )}
    </>
  );
}
