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
        "min-h-[42px] w-full bg-action text-[15px] font-semibold text-action-ink shadow-none hover:bg-action/85 active:bg-action/75",
        className,
      )}
      {...props}
    />
  );
}
