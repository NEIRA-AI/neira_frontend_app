import { useCallback, useMemo, useSyncExternalStore } from "react";

import { useAuth } from "@/features/auth";

/** Demo data only. Each browser store is isolated by the signed-in user and workspace. */
export type PreviewAgent = {
  id: string;
  name: string;
  role: string;
  description: string;
  model: string;
  avatar: "violet" | "mint" | "amber" | "blue";
  avatarLetter: string;
  channels: string[];
  active: boolean;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
  instruction?: string;
  welcomeMessage?: string;
};

export type CreatePreviewAgentInput = {
  name: string;
  model?: string;
  description?: string;
  role?: string;
  avatar?: PreviewAgent["avatar"];
  channels?: string[];
  instruction?: string;
  welcomeMessage?: string;
};

const storagePrefix = "neira.agents-preview.v1";
const emptyAgents: PreviewAgent[] = [];
export const initialHrAgentInstruction =
  "Помогай кандидатам узнать о вакансиях и отвечай дружелюбно и по делу.";
const initialAgents: PreviewAgent[] = [
  {
    id: "agent-001",
    name: "HR-бот",
    role: "HR-специалист",
    description:
      "Отвечает кандидатам на вопросы о вакансиях и помогает пройти первые этапы отбора.",
    model: "Gemini 2.5 Flash",
    avatar: "violet",
    avatarLetter: "H",
    channels: ["Telegram"],
    active: true,
    pinned: true,
    createdAt: "2026-09-12T11:30:00.000Z",
    updatedAt: "2026-10-10T14:10:00.000Z",
    instruction: initialHrAgentInstruction,
    welcomeMessage: "Здравствуйте! Расскажу о наших вакансиях.",
  },
  {
    id: "agent-002",
    name: "Подключение",
    role: "Помощник по настройке",
    description:
      "Помогает разобраться с подключением каналов и основными настройками NEIRA.",
    model: "GPT-4.1 mini",
    avatar: "blue",
    avatarLetter: "A",
    channels: [],
    active: false,
    pinned: false,
    createdAt: "2026-09-19T08:20:00.000Z",
    updatedAt: "2026-10-16T09:45:00.000Z",
  },
  {
    id: "agent-003",
    name: "Ассистент продаж",
    role: "Менеджер по продажам",
    description:
      "Рассказывает о продуктах, уточняет потребности и передаёт заинтересованных клиентов менеджеру.",
    model: "Gemini 2.5 Flash",
    avatar: "mint",
    avatarLetter: "A",
    channels: ["Instagram", "Facebook"],
    active: true,
    pinned: false,
    createdAt: "2026-10-02T13:15:00.000Z",
    updatedAt: "2026-10-08T10:00:00.000Z",
  },
];

const snapshots = new Map<string, PreviewAgent[]>();
const listeners = new Map<string, Set<() => void>>();

function cloneInitialAgents() {
  return initialAgents.map((agent) => ({
    ...agent,
    channels: [...agent.channels],
  }));
}

function storageKey(scope: string) {
  return `${storagePrefix}.${scope}`;
}

function readAgents(scope: string): PreviewAgent[] {
  if (typeof window === "undefined") return cloneInitialAgents();
  try {
    const saved = window.localStorage.getItem(storageKey(scope));
    if (!saved) return cloneInitialAgents();
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return cloneInitialAgents();
    return parsed.filter(
      (item): item is PreviewAgent =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.createdAt === "string" &&
        typeof item.active === "boolean",
    );
  } catch {
    return cloneInitialAgents();
  }
}

function getSnapshot(scope: string | null) {
  if (!scope) return emptyAgents;
  let snapshot = snapshots.get(scope);
  if (!snapshot) {
    snapshot = readAgents(scope);
    snapshots.set(scope, snapshot);
  }
  return snapshot;
}

function subscribe(scope: string | null, listener: () => void) {
  if (!scope) return () => {};
  let scopedListeners = listeners.get(scope);
  if (!scopedListeners) {
    scopedListeners = new Set();
    listeners.set(scope, scopedListeners);
  }
  scopedListeners.add(listener);
  return () => {
    scopedListeners.delete(listener);
    if (scopedListeners.size === 0) listeners.delete(scope);
  };
}

function commit(scope: string, next: PreviewAgent[]) {
  snapshots.set(scope, next);
  try {
    window.localStorage.setItem(storageKey(scope), JSON.stringify(next));
  } catch {
    // This UI preview still works when browser storage is unavailable.
  }
  listeners.get(scope)?.forEach((listener) => listener());
}

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto)
    return crypto.randomUUID();
  return `preview-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function requireScope(scope: string | null): string {
  if (!scope) throw new Error("Select a workspace to use Agents preview.");
  return scope;
}

/** All operations returned by this hook are bound to the current auth context. */
export function useAgentsPreviewStore() {
  const { user, workspaceId } = useAuth();
  const scope = user && workspaceId ? `${user.id}:${workspaceId}` : null;
  const subscribeToScope = useCallback(
    (listener: () => void) => subscribe(scope, listener),
    [scope],
  );
  const readScope = useCallback(() => getSnapshot(scope), [scope]);
  const agents = useSyncExternalStore(
    subscribeToScope,
    readScope,
    () => emptyAgents,
  );

  const actions = useMemo(() => {
    function getAgent(id: string) {
      return getSnapshot(scope).find((agent) => agent.id === id) ?? null;
    }

    function createAgent(input: CreatePreviewAgentInput): PreviewAgent {
      const now = new Date().toISOString();
      const agent: PreviewAgent = {
        id: newId(),
        name: input.name.trim(),
        role: input.role?.trim() || "Универсальный помощник",
        description: input.description?.trim() || "",
        model: input.model || "Gemini 2.5 Flash",
        avatar: input.avatar || "violet",
        avatarLetter: input.name.trim().charAt(0).toLocaleUpperCase() || "A",
        channels: input.channels ? [...input.channels] : [],
        active: false,
        pinned: false,
        createdAt: now,
        updatedAt: now,
        instruction: input.instruction,
        welcomeMessage: input.welcomeMessage,
      };
      commit(requireScope(scope), [agent, ...getSnapshot(scope)]);
      return agent;
    }

    function updateAgent(id: string, changes: Partial<PreviewAgent>) {
      const current = getAgent(id);
      if (!current) return null;
      const updated: PreviewAgent = {
        ...current,
        ...changes,
        id,
        createdAt: current.createdAt,
        updatedAt: new Date().toISOString(),
      };
      commit(
        requireScope(scope),
        getSnapshot(scope).map((agent) => (agent.id === id ? updated : agent)),
      );
      return updated;
    }

    function duplicateAgent(id: string) {
      const current = getAgent(id);
      if (!current) return null;
      const now = new Date().toISOString();
      const copy: PreviewAgent = {
        ...current,
        id: newId(),
        name: `${current.name} — копия`,
        channels: [...current.channels],
        active: false,
        pinned: false,
        createdAt: now,
        updatedAt: now,
      };
      commit(requireScope(scope), [copy, ...getSnapshot(scope)]);
      return copy;
    }

    function deleteAgents(ids: readonly string[]) {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      commit(
        requireScope(scope),
        getSnapshot(scope).filter((agent) => !idSet.has(agent.id)),
      );
    }

    function deleteAgent(id: string) {
      deleteAgents([id]);
    }

    function setAgentActive(id: string, active: boolean) {
      return updateAgent(id, { active });
    }

    function toggleAgentPinned(id: string) {
      const agent = getAgent(id);
      return agent ? updateAgent(id, { pinned: !agent.pinned }) : null;
    }

    function resetAgents() {
      commit(requireScope(scope), cloneInitialAgents());
    }

    return {
      getAgent,
      createAgent,
      updateAgent,
      duplicateAgent,
      deleteAgent,
      deleteAgents,
      setAgentActive,
      toggleAgentPinned,
      resetAgents,
    };
  }, [scope]);

  return { agents, ...actions };
}
