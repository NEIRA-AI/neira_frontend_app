import { useCallback, useEffect, useRef, useState } from "react";

const FRAME_INTERVAL_MS = 16;

function showImmediately() {
  return (
    document.hidden ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function advanceCodePoints(
  text: string,
  start: number,
  count: number,
  allowLastHighSurrogate: boolean,
) {
  let offset = start;
  let remaining = count;
  while (remaining > 0 && offset < text.length) {
    const first = text.charCodeAt(offset);
    if (first >= 0xd800 && first <= 0xdbff) {
      if (offset + 1 >= text.length && !allowLastHighSurrogate) break;
      const second = text.charCodeAt(offset + 1);
      offset += second >= 0xdc00 && second <= 0xdfff ? 2 : 1;
    } else {
      offset += 1;
    }
    remaining -= 1;
  }
  return offset;
}

export function useSmoothStreamingText() {
  const [visibleText, setVisibleText] = useState("");
  const rawTextRef = useRef("");
  const visibleOffsetRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const lastPaintRef = useRef(0);
  const completedRef = useRef(false);
  const onRevealedRef = useRef<(() => void) | null>(null);

  const finishIfRevealed = useCallback(() => {
    if (!completedRef.current) return;
    if (visibleOffsetRef.current < rawTextRef.current.length) return;
    completedRef.current = false;
    const onRevealed = onRevealedRef.current;
    onRevealedRef.current = null;
    onRevealed?.();
  }, []);

  const scheduleReveal = useCallback(() => {
    if (frameRef.current !== null) return;

    const tick = (time: number) => {
      frameRef.current = null;
      const target = rawTextRef.current;
      if (showImmediately()) {
        visibleOffsetRef.current = target.length;
        setVisibleText(target);
        lastPaintRef.current = 0;
        finishIfRevealed();
        return;
      }

      if (visibleOffsetRef.current < target.length) {
        const elapsed = lastPaintRef.current
          ? time - lastPaintRef.current
          : FRAME_INTERVAL_MS;
        if (elapsed >= FRAME_INTERVAL_MS) {
          const pending = target.length - visibleOffsetRef.current;
          const charactersPerSecond = Math.min(750, 90 + pending * 2);
          const count = Math.max(
            1,
            Math.min(
              12,
              Math.round((charactersPerSecond * Math.min(elapsed, 64)) / 1000),
            ),
          );
          const previousOffset = visibleOffsetRef.current;
          const nextOffset = advanceCodePoints(
            target,
            previousOffset,
            count,
            completedRef.current,
          );
          if (nextOffset > previousOffset) {
            visibleOffsetRef.current = nextOffset;
            setVisibleText(target.slice(0, nextOffset));
          }
          lastPaintRef.current = time;
          if (nextOffset === previousOffset) return;
        }
      }

      if (visibleOffsetRef.current < rawTextRef.current.length) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        lastPaintRef.current = 0;
        finishIfRevealed();
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);
  }, [finishIfRevealed]);

  const append = useCallback(
    (delta: string) => {
      if (!delta) return;
      rawTextRef.current += delta;
      scheduleReveal();
    },
    [scheduleReveal],
  );

  const complete = useCallback(
    (fullText?: string, onRevealed?: () => void) => {
      if (fullText !== undefined) {
        const visiblePrefix = rawTextRef.current.slice(
          0,
          visibleOffsetRef.current,
        );
        rawTextRef.current = fullText;
        if (!fullText.startsWith(visiblePrefix)) {
          visibleOffsetRef.current = fullText.length;
          setVisibleText(fullText);
        }
      }
      if (!completedRef.current) {
        completedRef.current = true;
        onRevealedRef.current = onRevealed ?? null;
      }
      scheduleReveal();
    },
    [scheduleReveal],
  );

  const reset = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    rawTextRef.current = "";
    visibleOffsetRef.current = 0;
    lastPaintRef.current = 0;
    completedRef.current = false;
    onRevealedRef.current = null;
    setVisibleText("");
  }, []);

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      onRevealedRef.current = null;
    },
    [],
  );

  return { visibleText, rawTextRef, append, complete, reset };
}
