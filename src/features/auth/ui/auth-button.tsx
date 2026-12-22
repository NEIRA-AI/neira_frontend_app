import type { ComponentProps } from "react";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";

export function AuthButton({
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        "min-h-[42px] w-full bg-auth-action text-[15px] font-semibold text-auth-action-ink shadow-none hover:bg-auth-action/85 active:bg-auth-action/75",
        className,
      )}
      {...props}
    />
  );
}
