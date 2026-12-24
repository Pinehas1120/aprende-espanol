import { useCallback, useMemo, useState } from "react";

const EMPTY = { answered: 0, correct: 0, wrongIds: [] };

/** Hasil semua jawaban kuis. Belum disimpan: hilang saat halaman dimuat ulang. */
export function useQuizStats() {
  const [stats, setStats] = useState(EMPTY);

  const record = useCallback((cardId, isCorrect) => {
    setStats((previous) => {
      const others = previous.wrongIds.filter((id) => id !== cardId);
      return {
        answered: previous.answered + 1,
        correct: previous.correct + (isCorrect ? 1 : 0),
        // Hanya kartu yang jawaban terakhirnya salah, yang terbaru di depan
        wrongIds: isCorrect ? others : [cardId, ...others],
      };
    });
  }, []);

  return useMemo(
    () => ({
      ...stats,
      accuracy: stats.answered ? Math.round((stats.correct / stats.answered) * 100) : null,
      record,
    }),
    [stats, record],
  );
}
