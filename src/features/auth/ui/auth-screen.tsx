import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { ROUTES } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { NeiraLogo } from "@/shared/ui/logo";
import { MaskIcon } from "@/shared/ui/mask-icon";

import arrowLeft from "../assets/arrow-left.svg";

type BackAction = { onClick: () => void } | { to: string; state?: unknown };

interface AuthScreenProps {
  title: string;
  description: ReactNode;
  children: ReactNode;
  back?: BackAction;
  /** Password recovery step; its back button is also shown on desktop. */
  step?: number;
  /** Decorates a completed action and centers its text. */
  icon?: ReactNode;
  illustration?: ReactNode;
  centered?: boolean;
}

export function AuthScreen({
  title,
  description,
  children,
  back,
  step,
  icon,
  illustration,
  centered = Boolean(icon ?? illustration),
}: AuthScreenProps) {
  const { t } = useTranslation("auth");
  const backClassName = cn(
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-ink-5 text-ink-70 hover:bg-ink-10 focus-visible:outline-2 focus-visible:outline-brand sm:size-8",
    !step && "sm:hidden",
  );
  const arrow = <MaskIcon className="size-6 sm:size-5" src={arrowLeft} />;

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <div className="flex min-h-11 items-center sm:min-h-6">
        {back &&
          ("to" in back ? (
            <Link
              aria-label={t("authLayout.back")}
              className={cn(backClassName, "-ml-3 sm:ml-0")}
              state={back.state}
              to={back.to}
            >
              {arrow}
            </Link>
          ) : (
            <button
              aria-label={t("authLayout.back")}
              className={cn(backClassName, "-ml-3 sm:ml-0")}
              onClick={back.onClick}
              type="button"
            >
              {arrow}
            </button>
          ))}
        <Link
          aria-label={t("authLayout.home")}
          className={cn(
            "flex h-6 items-center",
            back && "ml-6.5",
            back && (step ? "sm:ml-3" : "sm:ml-0"),
          )}
          to={ROUTES.HOME}
        >
          <NeiraLogo className="w-20" />
        </Link>
        {step && (
          <span className="ml-auto text-xs font-medium text-brand">
            {t("resetPassword.step", { step })}
          </span>
        )}
      </div>
      <header className={cn("space-y-2", centered && "text-center")}>
        {illustration}
        {icon && (
          <span className="mx-auto mb-5 flex size-18 items-center justify-center rounded-full bg-brand-20 text-brand">
            {icon}
          </span>
        )}
        <h1 className="text-2xl leading-[29px] font-bold">{title}</h1>
        <p className="text-sm leading-[17px] break-words text-ink-70">
          {description}
        </p>
      </header>
      {children}
    </div>
  );
}
