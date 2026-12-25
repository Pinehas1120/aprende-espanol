import { useEffect, useRef } from "react";

const MIN_DISTANCE = 56;
const DRAG_START = 8;
const ENTER_ANIMATION = { duration: 180, easing: "ease-out" };

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Geser elemen ke kiri atau kanan dengan jari. Mengembalikan ref untuk elemennya.
 * Elemennya perlu `touch-action: pan-y` di CSS, supaya halaman tetap bisa digulir ke atas dan ke bawah.
 */
export function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const elementRef = useRef(null);
  const handlers = useRef({});

  useEffect(() => {
    handlers.current = { onSwipeLeft, onSwipeRight };
  });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    let start = null;
    let hasDragged = false;

    const reset = () => {
      start = null;
      element.style.transform = "";
    };
    const handleDown = (event) => {
      hasDragged = false;
      if (event.pointerType === "mouse" || !event.isPrimary) return;
      start = { x: event.clientX, id: event.pointerId };
    };
    const handleMove = (event) => {
      if (!start || event.pointerId !== start.id) return;
      const distance = event.clientX - start.x;
      if (Math.abs(distance) > DRAG_START) hasDragged = true;
      if (hasDragged && !prefersReducedMotion()) element.style.transform = `translateX(${distance}px)`;
    };
    const handleUp = (event) => {
      if (!start || event.pointerId !== start.id) return;
      const distance = event.clientX - start.x;
      reset();
      if (Math.abs(distance) < MIN_DISTANCE) return;
      const isLeft = distance < 0;
      if (isLeft) handlers.current.onSwipeLeft();
      else handlers.current.onSwipeRight();
      if (!prefersReducedMotion()) {
        element.animate([{ transform: `translateX(${isLeft ? 48 : -48}px)`, opacity: 0.3 }, {}], ENTER_ANIMATION);
      }
    };
    // Geseran bukan ketukan, jadi tidak boleh ikut membalik kartu
    const handleClick = (event) => {
      if (!hasDragged) return;
      hasDragged = false;
      event.stopPropagation();
    };

    element.addEventListener("pointerdown", handleDown);
    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerup", handleUp);
    element.addEventListener("pointercancel", reset);
    element.addEventListener("click", handleClick, true);
    return () => {
      element.removeEventListener("pointerdown", handleDown);
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerup", handleUp);
      element.removeEventListener("pointercancel", reset);
      element.removeEventListener("click", handleClick, true);
    };
  }, []);

  return elementRef;
}
