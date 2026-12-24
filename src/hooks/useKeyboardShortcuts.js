import { useEffect, useRef } from "react";

const isTypingTarget = (element) => element?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element?.tagName);

/**
 * Memasang pintasan keyboard selama komponen pemakainya tampil.
 * `shortcuts` memetakan `event.key` ke fungsi. Diabaikan saat mengetik atau menekan Ctrl/Alt/Cmd.
 */
export function useKeyboardShortcuts(shortcuts) {
  const latestShortcuts = useRef(shortcuts);

  useEffect(() => {
    latestShortcuts.current = shortcuts;
  });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target)) return;
      latestShortcuts.current[event.key]?.(event);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);
}
