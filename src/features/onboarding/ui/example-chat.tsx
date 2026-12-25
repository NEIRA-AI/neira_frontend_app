import { useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/cn";

import type { AgentTask } from "../model/constants";
import {
  useLiveExampleDialog,
  type DialogMessage,
} from "../model/use-live-example-dialog";

function TypingDots() {
  return (
    <span className="ob-animate-fade-up flex items-center gap-1 self-start rounded-xl rounded-bl-sm bg-white/10 px-3 py-2.5">
      {[0, 150, 300].map((delay) => (
        <span
          className="size-1.5 animate-bounce rounded-full bg-white/70"
          key={delay}
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  );
}

function Bubble({ message }: { message: DialogMessage }) {
  return (
    <p
      className={cn(
        "ob-animate-fade-up max-w-[85%] rounded-xl px-2.5 py-1.5 whitespace-pre-line",
        message.from === "client"
          ? "self-end rounded-br-sm bg-[#7C3AED]"
          : "self-start rounded-bl-sm bg-white/10 text-white/90",
      )}
    >
      {message.text}
    </p>
  );
}

export function ExampleChat({
  agentId,
  agentName,
  task,
}: {
  agentId: string | null;
  agentName: string;
  task: AgentTask | null;
}) {
  const { t } = useTranslation("onboarding");
  const scrollRef = useRef<HTMLDivElement>(null);
  const questions = useMemo(
    () =>
      t(`done.liveQuestions.${task ?? "consultant"}`, {
        returnObjects: true,
      }) as string[],
    [t, task],
  );
  const fallbackMessages = useMemo(
    () =>
      t("done.example.messages", { returnObjects: true }) as {
        from: "client" | "agent";
        text: string;
      }[],
    [t],
  );
  const { messages, isAgentTyping, mode } = useLiveExampleDialog({
    agentId,
    questions,
    fallbackMessages,
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isAgentTyping]);

  return (
    <div className="w-full max-w-[260px]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ob-chat text-white shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-2.5 border-b border-white/8 px-3 py-2.5">
          <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-xs font-semibold">
            {agentName.charAt(0).toUpperCase()}
            <span className="absolute right-0 bottom-0 size-2 rounded-full bg-[#22C55E] ring-2 ring-ob-chat" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{agentName}</p>
            <p
              className={cn(
                "ob-animate-fade-in text-[10px]",
                isAgentTyping ? "text-[#B78BFF]" : "text-white/50",
              )}
              key={isAgentTyping ? "typing" : "online"}
            >
              {isAgentTyping
                ? t("done.example.typing")
                : t("done.example.online")}
            </p>
          </div>
        </div>
        <div
          className="flex h-[340px] flex-col gap-2 overflow-y-auto p-3 text-[10px] leading-snug [scrollbar-width:none]"
          ref={scrollRef}
        >
          {messages.map((message) => (
            <Bubble key={message.id} message={message} />
          ))}
          {isAgentTyping && <TypingDots />}
        </div>
      </div>
      <p className="mt-4 text-center text-[11px] text-white/70">
        {mode === "live"
          ? t("done.example.captionLive", { name: agentName })
          : mode === "fallback"
            ? t("done.example.captionFallback")
            : t("done.example.captionLoading", { name: agentName })}
      </p>
    </div>
  );
}
