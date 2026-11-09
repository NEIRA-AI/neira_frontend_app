import * as Popover from "@radix-ui/react-popover";
import { ListFilter, MoreVertical, Unplug } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/ui/button";

export function AgentChannelMenu({
  channelName,
  onDisconnect,
}: {
  channelName: string;
  onDisconnect: () => void;
}) {
  const { t } = useTranslation("agentsLive");
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const disconnectRef = useRef<HTMLButtonElement>(null);
  const mode = useRef<"hover" | "manual">("manual");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    },
    [],
  );

  function cancelClose() {
    if (closeTimer.current === null) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function closeAfterLeave() {
    if (mode.current !== "hover") return;
    cancelClose();
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      setOpen(false);
    }, 160);
  }

  return (
    <Popover.Root
      modal={false}
      open={open}
      onOpenChange={(next) => {
        cancelClose();
        if (next) mode.current = "manual";
        setOpen(next);
      }}
    >
      <Popover.Trigger asChild>
        <Button
          aria-label={t("channelActions", { name: channelName })}
          className="size-9 shrink-0 p-0 text-muted-strong"
          onClick={(event) => {
            cancelClose();
            if (open && mode.current === "hover") {
              event.preventDefault();
              mode.current = "manual";
            }
          }}
          onKeyDown={(event) => {
            mode.current = "manual";
            cancelClose();
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setOpen(true);
              if (open) disconnectRef.current?.focus();
            }
          }}
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            cancelClose();
            if (open) return;
            mode.current = "hover";
            setOpen(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") closeAfterLeave();
          }}
          size="sm"
          ref={triggerRef}
          variant="ghost"
        >
          <MoreVertical aria-hidden="true" className="size-4" />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          aria-label={t("channelActions", { name: channelName })}
          className="z-50 min-w-56 max-w-[calc(100vw-24px)] rounded-xl border border-line bg-surface p-1 text-sm text-ink shadow-lg outline-none"
          collisionPadding={12}
          onOpenAutoFocus={(event) => {
            if (mode.current === "hover") event.preventDefault();
          }}
          onCloseAutoFocus={(event) => {
            if (mode.current === "hover") event.preventDefault();
          }}
          onKeyDown={() => {
            mode.current = "manual";
            cancelClose();
          }}
          onPointerDownCapture={() => {
            mode.current = "manual";
            cancelClose();
          }}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") cancelClose();
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") closeAfterLeave();
          }}
          sideOffset={6}
        >
          <button
            className="flex min-h-9 w-full cursor-not-allowed items-center gap-2 rounded-lg px-3 text-left opacity-40"
            disabled
            type="button"
          >
            <ListFilter aria-hidden="true" className="size-4 shrink-0" />
            {t("exclusionLists")}
          </button>
          <button
            className="flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-danger outline-none hover:bg-danger-soft focus-visible:bg-danger-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-danger"
            onClick={() => {
              triggerRef.current?.focus();
              setOpen(false);
              onDisconnect();
            }}
            ref={disconnectRef}
            type="button"
          >
            <Unplug aria-hidden="true" className="size-4 shrink-0" />
            {t("disconnectFromAgent")}
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
