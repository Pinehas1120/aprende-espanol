import { useEffect, useRef } from "react";

/** Ref untuk deretan tombol yang bisa digeser: tombol yang dipilih (`aria-pressed`) selalu digeser sampai terlihat. */
export function useSelectedInView(selectedId) {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    const selected = row?.querySelector('[aria-pressed="true"]');
    if (!selected) return;
    const rowBox = row.getBoundingClientRect();
    const box = selected.getBoundingClientRect();
    if (box.left < rowBox.left || box.right > rowBox.right) {
      row.scrollLeft += box.left + box.width / 2 - (rowBox.left + rowBox.width / 2);
    }
  }, [selectedId]);

  return rowRef;
}
