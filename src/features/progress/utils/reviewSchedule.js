import { addDays, isDayKey, toDayKey } from "../../../utils/dates.js";

/** Jarak hari ke ulangan berikutnya untuk tiap tingkat. Tingkat 0 berarti jawaban terakhirnya salah. */
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30, 60];
const MAX_LEVEL = INTERVAL_DAYS.length - 1;

export const isReview = (value) =>
  Number.isInteger(value?.level) &&
  value.level >= 0 &&
  value.level <= MAX_LEVEL &&
  isDayKey(value.dueOn) &&
  typeof value.reviewedAt === "string" &&
  !Number.isNaN(Date.parse(value.reviewedAt));

/**
 * Jadwal sebuah kartu, atau null bila belum pernah dipelajari.
 * Kartu dari catatan lama belum punya jadwal, jadi dianggap sudah waktunya diulang (`dueOn` kosong).
 */
export function getReview(record, cardId) {
  const review = record.reviews[cardId];
  if (review) return review;
  if (record.knownIds.includes(cardId)) return { level: 1, dueOn: "" };
  return record.answers[cardId] ? { level: 0, dueOn: "" } : null;
}

/** Benar: naik satu tingkat, tetapi hanya bila memang sudah waktunya. Salah: kembali ke awal, diulang hari ini. */
export function scheduleNext(review, isCorrect, now) {
  const today = toDayKey(now);
  const reviewedAt = now.toISOString();
  if (!isCorrect) return { level: 0, dueOn: today, reviewedAt };
  if (review && review.dueOn > today) return { ...review, reviewedAt };
  const level = Math.min((review?.level ?? 0) + 1, MAX_LEVEL);
  return { level, dueOn: toDayKey(addDays(now, INTERVAL_DAYS[level])), reviewedAt };
}
