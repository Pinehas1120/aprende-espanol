import { useEffect, useRef } from "react";

const isTypingTarget = (element) => element?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element?.tagName);
const isControl = (element) => Boolean(element?.closest?.("a, button, summary"));

/**
 * Memasang pintasan keyboard selama komponen pemakainya tampil.
 * `shortcuts` memetakan `event.key` ke fungsi. Diabaikan saat mengetik atau menekan Ctrl/Alt/Cmd.
 * Spasi tetap menekan tombol yang dicapai lewat Tab, tetapi tidak tombol yang baru saja diklik.
 */
export function useKeyboardShortcuts(shortcuts) {
  const latestShortcuts = useRef(shortcuts);

  useEffect(() => {
    latestShortcuts.current = shortcuts;
  });

  useEffect(() => {
    let isTabbing = false;
    const handlePointerDown = () => {
      isTabbing = false;
    };
    const handleKeyDown = (event) => {
      if (event.key === "Tab") isTabbing = true;
      if (event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target)) return;
      if (event.key === " " && isTabbing && isControl(event.target)) return;
      latestShortcuts.current[event.key]?.(event);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
}
