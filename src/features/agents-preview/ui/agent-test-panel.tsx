import { ChevronDown, Settings2, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import type { PreviewAgent } from "../model/preview-store";
import editorDots from "../assets/editor-dots.png";
import sendIcon from "../assets/send.svg";
import refreshIcon from "../assets/refresh.svg";
import dropdownIcon from "../assets/dropdown.svg";
import rotateIcon from "../assets/rotate.svg";
import editIcon from "../assets/editor-edit.svg";
import copyIcon from "../assets/copy.svg";
import historyIcon from "../assets/history.svg";

type ChatMessage = {
  id: string;
  from: "agent" | "user";
  text: string;
};

type ChatSession = {
  id: string;
  title: string;
  when: string;
  messages: ChatMessage[];
};

type ModelParameter = {
  name: string;
  enabled: boolean;
  value: number;
  max: number;
};

const modelOptions = [
  { value: "Gemini 2.5 Flash", label: "Gemini 2.5 Flash" },
  { value: "google/gemini-3-flash-preview", label: "Gemini 3 Flash Preview" },
  { value: "deepseek/deepseek-v3.2", label: "DeepSeek V3.2" },
  { value: "openai/gpt-5-nano", label: "GPT-5 Nano" },
];

const defaultParameters: ModelParameter[] = [
  { name: "temperature", enabled: true, value: 0.7, max: 1 },
  { name: "Top P", enabled: false, value: 0.7, max: 1 },
  { name: "Frequency Penalty", enabled: false, value: 0.7, max: 1 },
  { name: "Presence Penalty", enabled: true, value: 0.7, max: 1 },
  { name: "Max Tokens", enabled: true, value: 512, max: 2048 },
];

type ChatCopy = {
  welcome: string;
  candidateQuestion: string;
  replyFixture: string;
  questionFixture: string;
  replyFixtureTwo: string;
  historyOne: string;
  historyTwo: string;
  historyThree: string;
  yesterday: string;
};

function initialMessages(agent: PreviewAgent, copy: ChatCopy): ChatMessage[] {
  return [
    {
      id: "welcome",
      from: "agent",
      text: agent.welcomeMessage || copy.welcome,
    },
  ];
}

function initialSessions(agent: PreviewAgent, copy: ChatCopy): ChatSession[] {
  return [
    {
      id: "first",
      title: copy.historyOne,
      when: copy.yesterday,
      messages: initialMessages(agent, copy),
    },
    {
      id: "second",
      title: copy.historyTwo,
      when: copy.yesterday,
      messages: [
        { id: "s2-1", from: "agent", text: copy.welcome },
        { id: "s2-2", from: "user", text: copy.candidateQuestion },
        {
          id: "s2-3",
          from: "agent",
          text: copy.replyFixture,
        },
      ],
    },
    {
      id: "third",
      title: copy.historyThree,
      when: copy.yesterday,
      messages: [
        { id: "s3-1", from: "agent", text: copy.welcome },
        { id: "s3-2", from: "user", text: copy.questionFixture },
        { id: "s3-3", from: "agent", text: copy.replyFixtureTwo },
      ],
    },
  ];
}

export function AgentTestPanel({
  agent,
  model,
  onModelChange,
}: {
  agent: PreviewAgent;
  model: string;
  onModelChange: (model: string) => void;
}) {
  const { t } = useTranslation("agentsPreview");
  const copy: ChatCopy = {
    welcome: t("editorChat.welcome"),
    candidateQuestion: t("editorChat.candidateQuestion"),
    replyFixture: t("editorChat.replyFixture"),
    questionFixture: t("editorChat.questionFixture"),
    replyFixtureTwo: t("editorChat.replyFixtureTwo"),
    historyOne: t("editorChat.historyOne"),
    historyTwo: t("editorChat.historyNumber", { number: 2 }),
    historyThree: t("editorChat.historyNumber", { number: 3 }),
    yesterday: t("editorChat.yesterday"),
  };
  const [modelOpen, setModelOpen] = useState(false);
  const [parametersOpen, setParametersOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [parameters, setParameters] = useState(defaultParameters);
  const [sessions, setSessions] = useState(() => initialSessions(agent, copy));
  const [activeSessionId, setActiveSessionId] = useState("first");
  const [messages, setMessages] = useState(() => initialMessages(agent, copy));
  const [composer, setComposer] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const replyTimer = useRef<number | null>(null);
  const messageListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    };
  }, []);

  useEffect(() => {
    const list = messageListRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isTyping]);

  const updateParameter = (name: string, change: Partial<ModelParameter>) => {
    setParameters((current) =>
      current.map((parameter) =>
        parameter.name === name ? { ...parameter, ...change } : parameter,
      ),
    );
  };

  const sendMessage = () => {
    const text = composer.trim();
    if (!text || isTyping) return;
    const message = { id: crypto.randomUUID(), from: "user" as const, text };
    setMessages((current) => [...current, message]);
    setSessions((current) =>
      current.map((session) =>
        session.id === activeSessionId
          ? { ...session, messages: [...session.messages, message] }
          : session,
      ),
    );
    setComposer("");
    setIsTyping(true);
    replyTimer.current = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: crypto.randomUUID(),
        from: "agent",
        text: t("editorChat.replyToMessage", {
          message: text.length > 70 ? `${text.slice(0, 70)}…` : text,
        }),
      };
      setMessages((current) => [...current, reply]);
      setSessions((current) =>
        current.map((session) =>
          session.id === activeSessionId
            ? { ...session, messages: [...session.messages, reply] }
            : session,
        ),
      );
      setIsTyping(false);
      replyTimer.current = null;
    }, 700);
  };

  const startNewChat = () => {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    setIsTyping(false);
    const id = crypto.randomUUID();
    const next = initialMessages(agent, copy);
    setSessions((current) => [
      {
        id,
        title: t("editorChat.historyNumber", { number: current.length + 1 }),
        when: t("editorChat.now"),
        messages: next,
      },
      ...current,
    ]);
    setActiveSessionId(id);
    setMessages(next);
    setHistoryOpen(false);
  };

  const selectSession = (session: ChatSession) => {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    setIsTyping(false);
    setActiveSessionId(session.id);
    setMessages(session.messages);
    setHistoryOpen(false);
  };

  const removeSession = (id: string) => {
    setSessions((current) => current.filter((session) => session.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId("");
      setMessages(initialMessages(agent, copy));
    }
  };

  return (
    <aside className="relative flex min-h-[620px] min-w-0 flex-col overflow-hidden border-t border-line bg-surface lg:h-[calc(100dvh-80px)] lg:w-[360px] lg:shrink-0 lg:border-t-0 lg:border-l xl:w-[400px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12] dark:opacity-[0.13]"
        style={{
          backgroundImage: `url(${editorDots})`,
          backgroundSize: "1800px 1800px",
        }}
      />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-4 px-3 py-6 lg:px-4 lg:py-8">
        <div className="relative">
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              className="text-sm font-semibold text-ink"
              htmlFor="agent-model-picker"
            >
              {t("editorChat.model")}
            </label>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-muted hover:bg-subtle hover:text-ink"
              onClick={() => setHistoryOpen((current) => !current)}
              aria-expanded={historyOpen}
            >
              <img src={historyIcon} alt="" />
              {t("editorChat.history")}{" "}
              <ChevronDown aria-hidden="true" className="size-3" />
            </button>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-subtle">
            <button
              id="agent-model-picker"
              type="button"
              aria-expanded={modelOpen}
              aria-label={t("editorChat.selectModel")}
              className="flex min-h-11 min-w-0 flex-1 items-center justify-between gap-2 rounded-xl px-3 text-left text-xs text-ink hover:bg-brand-soft"
              onClick={() => {
                setModelOpen((current) => !current);
                setParametersOpen(false);
              }}
            >
              <span className="truncate">{model}</span>
              <img src={dropdownIcon} alt="" />
            </button>
            <button
              type="button"
              aria-label={t("editorChat.modelParameters")}
              aria-expanded={parametersOpen}
              className="mr-1 flex size-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-brand-soft hover:text-brand"
              onClick={() => {
                setParametersOpen((current) => !current);
                setModelOpen(false);
              }}
            >
              <Settings2 aria-hidden="true" className="size-4" />
            </button>
          </div>
          {modelOpen && (
            <div className="absolute top-full right-0 left-0 z-30 mt-2 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-xl">
              {modelOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm text-ink hover:bg-brand-soft"
                  onClick={() => {
                    onModelChange(option.value);
                    setModelOpen(false);
                  }}
                >
                  {option.label}
                </button>
              ))}
              <div className="mt-1 border-t border-line px-3 py-2 text-sm text-brand">
                + {t("editorChat.otherModel")}
              </div>
            </div>
          )}
          {parametersOpen && (
            <div className="absolute top-full right-0 left-0 z-30 mt-2 rounded-xl border border-line bg-surface p-4 shadow-xl">
              <h3 className="mb-4 text-base font-semibold text-ink">
                {t("editorChat.parameters")}
              </h3>
              <div className="space-y-4">
                {parameters.map((parameter) => (
                  <div
                    key={parameter.name}
                    className="grid grid-cols-[1fr_90px_60px] items-center gap-2"
                  >
                    <label className="flex min-w-0 items-center gap-2 text-xs text-ink">
                      <input
                        type="checkbox"
                        checked={parameter.enabled}
                        onChange={(event) =>
                          updateParameter(parameter.name, {
                            enabled: event.target.checked,
                          })
                        }
                        className="accent-brand-fill"
                      />
                      <span className="truncate">
                        {parameter.name === "temperature"
                          ? t("editorChat.temperature")
                          : parameter.name}
                      </span>
                    </label>
                    <input
                      aria-label={
                        parameter.name === "temperature"
                          ? t("editorChat.temperature")
                          : parameter.name
                      }
                      type="range"
                      min={0}
                      max={parameter.max}
                      step={parameter.max === 1 ? 0.1 : 1}
                      value={parameter.value}
                      disabled={!parameter.enabled}
                      onChange={(event) =>
                        updateParameter(parameter.name, {
                          value: Number(event.target.value),
                        })
                      }
                      className="w-full accent-brand-fill disabled:opacity-40"
                    />
                    <input
                      aria-label={t("editorChat.parameterValue", {
                        name:
                          parameter.name === "temperature"
                            ? t("editorChat.temperature")
                            : parameter.name,
                      })}
                      type="number"
                      min={0}
                      max={parameter.max}
                      step={parameter.max === 1 ? 0.1 : 1}
                      value={parameter.value}
                      disabled={!parameter.enabled}
                      onChange={(event) =>
                        updateParameter(parameter.name, {
                          value: Number(event.target.value),
                        })
                      }
                      className="w-full rounded-lg bg-subtle px-1 py-1 text-center text-xs text-ink disabled:opacity-40"
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="mt-5 w-full border-t border-line pt-4 text-left text-sm text-brand"
                onClick={() => setParametersOpen(false)}
              >
                {t("editorChat.debugModels")}
              </button>
            </div>
          )}
          {historyOpen && (
            <div className="absolute top-0 right-0 z-40 w-[min(310px,90vw)] rounded-xl border border-line bg-surface p-2 shadow-2xl">
              <div className="mb-1 flex items-center justify-between px-1 text-xs font-semibold text-muted">
                {t("editorChat.testHistory")}
                <button
                  type="button"
                  onClick={() => setHistoryOpen(false)}
                  aria-label={t("editorChat.closeHistory")}
                >
                  ×
                </button>
              </div>
              {sessions.length === 0 ? (
                <p className="p-3 text-xs text-muted">
                  {t("editorChat.historyEmpty")}
                </p>
              ) : (
                sessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center gap-1 rounded-lg hover:bg-subtle"
                  >
                    <button
                      type="button"
                      className="flex min-w-0 flex-1 items-center gap-2 px-2 py-2 text-left"
                      onClick={() => selectSession(session)}
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        ✥
                      </span>
                      <span className="min-w-0 text-xs text-ink">
                        <span className="block truncate">{session.title}</span>
                        <span className="block text-[11px] text-muted">
                          {session.when}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={t("editorChat.removeHistory", {
                        name: session.title,
                      })}
                      className="p-2 text-muted hover:text-danger"
                      onClick={() => removeSession(session.id)}
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="flex min-h-[460px] flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-page shadow-sm">
          <div className="flex min-h-14 items-center justify-between gap-2 border-b border-line bg-surface px-3">
            <button
              type="button"
              className="flex min-w-0 items-center gap-2 text-left"
              onClick={() => setHistoryOpen((current) => !current)}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm text-brand">
                {agent.name.charAt(0).toUpperCase()}
              </span>
              <span className="truncate text-sm font-medium text-ink">
                {agent.name}
              </span>
              <img src={dropdownIcon} alt="" />
            </button>
            <button
              type="button"
              aria-label={t("editorChat.newChat")}
              onClick={startNewChat}
              className="rounded-md p-1 text-muted hover:bg-subtle hover:text-ink"
            >
              <img src={refreshIcon} alt="" />
            </button>
          </div>
          <div
            ref={messageListRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col ${message.from === "user" ? "items-end" : "items-start"}`}
              >
                <div className="max-w-[90%] rounded-2xl bg-subtle px-3 py-2 text-xs leading-snug text-ink">
                  {message.text}
                </div>
                {message.id !== "welcome" && (
                  <div className="mt-1 flex items-center gap-1 opacity-70">
                    <button
                      type="button"
                      aria-label={t("editorChat.repeatReply")}
                      className="rounded p-0.5 hover:bg-subtle"
                      onClick={() => setComposer(message.text)}
                    >
                      <img src={rotateIcon} alt="" />
                    </button>
                    <button
                      type="button"
                      aria-label={t("editorChat.editText")}
                      className="rounded p-0.5 hover:bg-subtle"
                      onClick={() => setComposer(message.text)}
                    >
                      <img src={editIcon} alt="" />
                    </button>
                    <button
                      type="button"
                      aria-label={t("editorChat.copyText")}
                      className="rounded p-0.5 hover:bg-subtle"
                      onClick={() =>
                        void navigator.clipboard.writeText(message.text)
                      }
                    >
                      <img src={copyIcon} alt="" />
                    </button>
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="w-fit rounded-2xl bg-subtle px-3 py-2 text-xs text-muted">
                {t("editorChat.typing", { name: agent.name })}
              </div>
            )}
          </div>
          <form
            className="border-t border-line p-3"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <div className="flex items-center gap-2 rounded-2xl bg-surface px-3 py-2">
              <input
                aria-label={t("editorChat.messageLabel")}
                className="min-w-0 flex-1 bg-transparent text-xs text-ink outline-none placeholder:text-muted"
                placeholder={t("editorChat.messagePlaceholder")}
                value={composer}
                disabled={isTyping}
                onChange={(event) => setComposer(event.target.value)}
              />
              <button
                type="submit"
                aria-label={t("editorChat.sendMessage")}
                disabled={!composer.trim() || isTyping}
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-fill text-on-brand disabled:opacity-60"
              >
                <img src={sendIcon} alt="" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </aside>
  );
}
