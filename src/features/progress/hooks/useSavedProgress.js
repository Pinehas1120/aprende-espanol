import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { canSaveProgress, readProgress, watchProgress, writeProgress } from "../../../services/progressStorage.js";
import { mergeRecords } from "../utils/mergeRecords.js";
import { addAnswer, addQuiz, markCard, normalizeRecord } from "../utils/progressRecord.js";

const load = () => normalizeRecord(readProgress());

/**
 * Status hafal dan riwayat kuis, dipakai bersama semua halaman dan disimpan di browser setiap kali berubah.
 * `isSaved` false berarti browser menolak penyimpanan, jadi progres hanya bertahan sampai halaman ditutup.
 */
export function useSavedProgress() {
  const [state, setState] = useState(() => ({ record: load(), isSaved: canSaveProgress() }));
  const latest = useRef(state);

  const show = useCallback((next) => {
    latest.current = next;
    setState(next);
  }, []);

  const update = useCallback(
    (change) => {
      // Dibaca ulang dulu, supaya perubahan dari tab lain tidak tertimpa
      const base = latest.current.isSaved ? load() : latest.current.record;
      const record = change(base, new Date());
      show({ record, isSaved: writeProgress(record) });
      return record;
    },
    [show],
  );

  useEffect(() => watchProgress(() => show({ record: load(), isSaved: true })), [show]);

  return useMemo(() => {
    const knownIds = new Set(state.record.knownIds);
    return {
      ...state,
      isKnown: (cardId) => knownIds.has(cardId),
      setKnown: (cardId, isKnown) => update((record, now) => markCard(record, cardId, isKnown, now)),
      recordAnswer: (cardId, isCorrect) => update((record, now) => addAnswer(record, cardId, isCorrect, now)),
      recordQuiz: (quiz) => update((record, now) => addQuiz(record, quiz, now)),
      restore: (backup) => update((record) => mergeRecords(record, backup)),
    };
  }, [state, update]);
}
