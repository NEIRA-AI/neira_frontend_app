import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

export const MIN_CHAT_WIDTH = 320;
export const MAX_CHAT_WIDTH = 720;
const MIN_EDITOR_WIDTH = 460;
const DEFAULT_CHAT_WIDTH = 400;
const CHAT_WIDTH_STORAGE_KEY = "neira.agent-chat-width";

type DragState = {
  pointerId: number;
  startX: number;
  startWidth: number;
  startPreferredWidth: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function maxChatWidth(containerWidth: number) {
  return Math.max(
    MIN_CHAT_WIDTH,
    Math.min(MAX_CHAT_WIDTH, containerWidth - MIN_EDITOR_WIDTH),
  );
}

function readSavedWidth() {
  try {
    const saved = window.localStorage.getItem(CHAT_WIDTH_STORAGE_KEY);
    if (saved === null) return DEFAULT_CHAT_WIDTH;
    const width = Number(saved);
    return Number.isFinite(width)
      ? clamp(width, MIN_CHAT_WIDTH, MAX_CHAT_WIDTH)
      : DEFAULT_CHAT_WIDTH;
  } catch {
    return DEFAULT_CHAT_WIDTH;
  }
}

function saveWidth(width: number) {
  try {
    window.localStorage.setItem(CHAT_WIDTH_STORAGE_KEY, String(width));
  } catch {
    // Resizing still works when browser storage is unavailable.
  }
}

export function useResizableAgentChat() {
  const panelRef = useRef<HTMLElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const [preferredWidth, setPreferredWidth] = useState(readSavedWidth);
  const preferredWidthRef = useRef(preferredWidth);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isResizing, setIsResizing] = useState(false);
  const maximumWidth = containerWidth
    ? maxChatWidth(containerWidth)
    : MAX_CHAT_WIDTH;
  const chatWidth = clamp(preferredWidth, MIN_CHAT_WIDTH, maximumWidth);

  useEffect(() => {
    const container = panelRef.current?.parentElement;
    if (!container) return;

    const measure = () =>
      setContainerWidth(container.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  function setWidth(width: number) {
    preferredWidthRef.current = width;
    setPreferredWidth(width);
  }

  function currentMaximumWidth() {
    const container = panelRef.current?.parentElement;
    return container
      ? maxChatWidth(container.getBoundingClientRect().width)
      : maximumWidth;
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    event.currentTarget.focus();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startWidth: panelRef.current?.getBoundingClientRect().width ?? chatWidth,
      startPreferredWidth: preferredWidthRef.current,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setWidth(
      clamp(
        Math.round(drag.startWidth + drag.startX - event.clientX),
        MIN_CHAT_WIDTH,
        currentMaximumWidth(),
      ),
    );
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsResizing(false);
    const width = clamp(
      preferredWidthRef.current,
      MIN_CHAT_WIDTH,
      currentMaximumWidth(),
    );
    if (width === drag.startWidth) {
      setWidth(drag.startPreferredWidth);
    } else {
      saveWidth(width);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const maximum = currentMaximumWidth();
    const current = clamp(preferredWidthRef.current, MIN_CHAT_WIDTH, maximum);
    const step = event.shiftKey ? 48 : 16;
    let next: number;

    switch (event.key) {
      case "ArrowLeft":
        next = current + step;
        break;
      case "ArrowRight":
        next = current - step;
        break;
      case "Home":
        next = MIN_CHAT_WIDTH;
        break;
      case "End":
        next = maximum;
        break;
      default:
        return;
    }

    event.preventDefault();
    next = clamp(next, MIN_CHAT_WIDTH, maximum);
    if (next === current) return;
    setWidth(next);
    saveWidth(next);
  }

  function resetWidth() {
    setWidth(DEFAULT_CHAT_WIDTH);
    saveWidth(DEFAULT_CHAT_WIDTH);
  }

  return {
    chatWidth,
    maximumWidth,
    isResizing,
    panelRef,
    handlePointerDown,
    handlePointerMove,
    finishDrag,
    handleKeyDown,
    resetWidth,
  };
}
