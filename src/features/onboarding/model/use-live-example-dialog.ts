import { useEffect, useState } from "react";

import {
  createTestSession,
  listPromptVersions,
  sendTestMessage,
} from "@/features/agents";

export type DialogMessage = {
  id: string;
  from: "client" | "agent";
  text: string;
};

export type DialogMode = "loading" | "live" | "fallback";

const PAUSE_BEFORE_QUESTION_MS = 700;
const PAUSE_BEFORE_TYPING_MS = 500;
const FALLBACK_TYPING_MS = 1200;
const CHARS_PER_TICK = 3;
const TICK_MS = 30;

const abortError = () => new DOMException("Aborted", "AbortError");

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(abortError());
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(abortError());
      },
      { once: true },
    );
  });

/** Ask the new agent the scripted questions in a private test session. */
export function useLiveExampleDialog({
  agentId,
  questions,
  fallbackMessages,
}: {
  agentId: string | null;
  questions: string[];
  fallbackMessages: { from: "client" | "agent"; text: string }[];
}) {
  const [messages, setMessages] = useState<DialogMessage[]>([]);
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [mode, setMode] = useState<DialogMode>("loading");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const push = (message: DialogMessage) =>
      setMessages((previous) => [...previous, message]);
    const appendToLast = (chunk: string) =>
      setMessages((previous) =>
        previous.map((message, index) =>
          index === previous.length - 1
            ? { ...message, text: message.text + chunk }
            : message,
        ),
      );
    const typeOut = async (id: string, text: string) => {
      push({ id, from: "agent", text: "" });
      for (let shown = 0; shown < text.length; shown += CHARS_PER_TICK) {
        appendToLast(text.slice(shown, shown + CHARS_PER_TICK));
        await sleep(TICK_MS, signal);
      }
    };

    const playFallback = async () => {
      setMode("fallback");
      setMessages([]);
      for (const [index, message] of fallbackMessages.entries()) {
        const id = `fallback-${index}`;
        if (message.from === "client") {
          await sleep(PAUSE_BEFORE_QUESTION_MS, signal);
          push({ id, from: "client", text: message.text });
          continue;
        }
        await sleep(PAUSE_BEFORE_TYPING_MS, signal);
        setIsAgentTyping(true);
        await sleep(FALLBACK_TYPING_MS, signal);
        setIsAgentTyping(false);
        await typeOut(id, message.text);
      }
    };

    const playLive = async (id: string) => {
      const versions = await listPromptVersions(id);
      const version = versions[0];
      if (!version) throw new Error("The agent has no prompt version");
      const session = await createTestSession(id, {
        prompt_version_id: version.id,
      });
      if (signal.aborted) throw abortError();
      setMode("live");
      for (const [index, question] of questions.entries()) {
        await sleep(PAUSE_BEFORE_QUESTION_MS, signal);
        push({ id: `client-${index}`, from: "client", text: question });
        await sleep(PAUSE_BEFORE_TYPING_MS, signal);
        setIsAgentTyping(true);
        const reply = await sendTestMessage(id, session.id, {
          content: question,
        }).finally(() => setIsAgentTyping(false));
        if (signal.aborted) throw abortError();
        const text = reply.assistant_message?.content.trim();
        if (!text) throw new Error("The agent returned an empty answer");
        await typeOut(`agent-${index}`, text);
      }
    };

    const run = async () => {
      try {
        if (agentId) await playLive(agentId);
        else await playFallback();
      } catch {
        if (signal.aborted) return;
        setIsAgentTyping(false);
        await playFallback().catch(() => undefined);
      }
    };

    void run();
    return () => controller.abort();
  }, [agentId, questions, fallbackMessages]);

  return { messages, isAgentTyping, mode };
}
