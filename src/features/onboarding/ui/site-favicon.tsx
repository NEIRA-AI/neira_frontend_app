import { Globe } from "@phosphor-icons/react";
import { useState } from "react";

import { cn } from "@/shared/lib/cn";

export function SiteFavicon({
  hostname,
  className,
}: {
  hostname: string;
  className?: string;
}) {
  const [failedHost, setFailedHost] = useState<string | null>(null);

  if (!hostname || failedHost === hostname) {
    return <Globe className={cn("size-4 text-ob-muted", className)} />;
  }

  return (
    <img
      alt=""
      className={cn("size-4 rounded-sm", className)}
      onError={() => setFailedHost(hostname)}
      src={`https://${hostname}/favicon.ico`}
    />
  );
}
