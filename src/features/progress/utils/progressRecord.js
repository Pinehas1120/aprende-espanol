import { toDayKey } from "../../../utils/dates.js";
import { getReview, isReview, scheduleNext } from "./reviewSchedule.js";

export const VERSION = 1;
export const MAX_QUIZZES = 50;

/**
 * Catatan progres yang disimpan:
 * - knownIds: id kartu yang sudah hafal
 * - answers: { [cardId]: { correct, wrong, isLastCorrect } }
 * - reviews: { [cardId]: { level, dueOn: "2026-12-27", reviewedAt } }, jadwal ulangan; tidak ada pada catatan lama
 * - days: { "2026-12-24": { correct, wrong, known } }, `known` = jumlah kartu hafal di akhir hari itu
 * - quizzes: [{ finishedAt, topicId, correct, total }], terbaru di depan; topicId null berarti campuran
 */
export const EMPTY_RECORD = { version: VERSION, knownIds: [], answers: {}, reviews: {}, days: {}, quizzes: [] };

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const isCount = (value) => Number.isInteger(value) && value >= 0;
const isTally = (value) => isObject(value) && isCount(value.correct) && isCount(value.wrong);
const pickEntries = (value, isValid) =>
  isObject(value) ? Object.fromEntries(Object.entries(value).filter(([key, item]) => isValid(item, key))) : {};

/** Membuang bagian yang rusak dari data tersimpan, supaya aplikasi tetap bisa dibuka. */
export function normalizeRecord(value) {
  if (!isObject(value)) return EMPTY_RECORD;
  return {
    version: VERSION,
    knownIds: Array.isArray(value.knownIds)
      ? [...new Set(value.knownIds.filter((id) => typeof id === "string"))]
      : [],
    answers: pickEntries(value.answers, isTally),
    reviews: pickEntries(value.reviews, isReview),
    days: pickEntries(value.days, (day, key) => /^\d{4}-\d{2}-\d{2}$/.test(key) && isTally(day) && isCount(day.known)),
    quizzes: Array.isArray(value.quizzes)
      ? value.quizzes.filter(
          (quiz) =>
            isObject(quiz) &&
            !Number.isNaN(Date.parse(quiz.finishedAt)) &&
            isCount(quiz.correct) &&
            isCount(quiz.total) &&
            quiz.total > 0,
        )
      : [],
  };
}

const addTally = (tally, isCorrect) => ({
  correct: (tally?.correct ?? 0) + (isCorrect ? 1 : 0),
  wrong: (tally?.wrong ?? 0) + (isCorrect ? 0 : 1),
});

/** Menandai hafal atau belum, sekaligus menjadwalkan ulangan berikutnya. */
export function markCard(record, cardId, isKnown, now) {
  const others = record.knownIds.filter((id) => id !== cardId);
  const knownIds = isKnown ? [...others, cardId] : others;
  const dayKey = toDayKey(now);
  const day = record.days[dayKey] ?? { correct: 0, wrong: 0 };
  return {
    ...record,
    knownIds,
    reviews: { ...record.reviews, [cardId]: scheduleNext(getReview(record, cardId), isKnown, now) },
    days: { ...record.days, [dayKey]: { ...day, known: knownIds.length } },
  };
}

/** Satu jawaban kuis: benar berarti sudah hafal, salah berarti belum hafal. */
export function addAnswer(record, cardId, isCorrect, now) {
  const marked = markCard(record, cardId, isCorrect, now);
  const dayKey = toDayKey(now);
  const day = marked.days[dayKey];
  return {
    ...marked,
    answers: {
      ...record.answers,
      [cardId]: { ...addTally(record.answers[cardId], isCorrect), isLastCorrect: isCorrect },
    },
    days: { ...marked.days, [dayKey]: { ...day, ...addTally(day, isCorrect) } },
  };
}

export function addQuiz(record, { topicId, correct, total }, now) {
  const quiz = { finishedAt: now.toISOString(), topicId, correct, total };
  return { ...record, quizzes: [quiz, ...record.quizzes].slice(0, MAX_QUIZZES) };
}
