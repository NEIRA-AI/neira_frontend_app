import { useTranslation } from "react-i18next";

import { VerificationCodeInput } from "./verification-code-input";

const emailCodeId = "email-verification-code";

interface EmailCodeFieldProps {
  code: string;
  autoFocus?: boolean;
  readOnly?: boolean;
  error?: string | null;
  onChange: (code: string) => void;
  onComplete?: (code: string) => void;
}

export function EmailCodeField({
  code,
  autoFocus,
  readOnly,
  error,
  onChange,
  onComplete,
}: EmailCodeFieldProps) {
  const { t } = useTranslation("auth");

  return (
    <div className="space-y-2">
      <VerificationCodeInput
        autoFocus={autoFocus}
        id={emailCodeId}
        invalid={Boolean(error)}
        label={t("verify.code")}
        onChange={onChange}
        onComplete={onComplete}
        readOnly={readOnly}
        value={code}
      />
      {error && (
        <p
          className="text-center text-sm text-danger"
          id={`${emailCodeId}-error`}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
