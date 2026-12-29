import { useTranslation } from "react-i18next";

const roles = ["owner", "admin", "manager", "reader"] as const;

export function useRoleLabel() {
  const { t } = useTranslation("dashboard");

  return (value: string | undefined) => {
    const role = roles.find((item) => item === value);
    return role ? t(`roles.${role}`) : "";
  };
}
