import { useCallback, useMemo, useState } from "react";

/** Status hafal, dipakai bersama oleh flashcard dan kuis. Belum disimpan: hilang saat halaman dimuat ulang. */
export function useKnownCards() {
  const [knownIds, setKnownIds] = useState(() => new Set());

  const isKnown = useCallback((cardId) => knownIds.has(cardId), [knownIds]);

  const setKnown = useCallback((cardId, known) => {
    setKnownIds((previous) => {
      const next = new Set(previous);
      if (known) next.add(cardId);
      else next.delete(cardId);
      return next;
    });
  }, []);

  return useMemo(() => ({ isKnown, setKnown }), [isKnown, setKnown]);
}
