import { MAX_QUIZZES } from "./progressRecord.js";

const countAnswers = (tally) => (tally ? tally.correct + tally.wrong : 0);
const unionKeys = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])];

/** Catatan yang terakhir mempelajari kartu ini, atau null bila tidak ada yang mencatat waktunya. */
function getNewer(a, b, cardId) {
  const timeA = Date.parse(a.reviews[cardId]?.reviewedAt ?? "");
  const timeB = Date.parse(b.reviews[cardId]?.reviewedAt ?? "");
  if (Number.isNaN(timeA) && Number.isNaN(timeB)) return null;
  return Number.isNaN(timeB) || timeA >= timeB ? a : b;
}

function mergeAnswer(a, b, cardId) {
  const [answerA, answerB] = [a.answers[cardId], b.answers[cardId]];
  const fuller = countAnswers(answerA) >= countAnswers(answerB) ? answerA : answerB;
  const latest = getNewer(a, b, cardId)?.answers[cardId] ?? fuller;
  return { ...fuller, isLastCorrect: latest.isLastCorrect };
}

function mergeDay(dayA, dayB) {
  if (!dayA || !dayB) return dayA ?? dayB;
  const difference = countAnswers(dayA) - countAnswers(dayB) || dayA.known - dayB.known;
  return difference >= 0 ? dayA : dayB;
}

function mergeDays(a, b, knownCount) {
  const dayKeys = unionKeys(a.days, b.days).sort();
  const days = Object.fromEntries(dayKeys.map((key) => [key, mergeDay(a.days[key], b.days[key])]));
  const lastDay = dayKeys.at(-1);
  if (lastDay) days[lastDay] = { ...days[lastDay], known: knownCount };
  return days;
}

/**
 * Menggabungkan catatan dua perangkat. Status dan jadwal kartu diambil dari yang terakhir mempelajarinya.
 * Hitungan jawaban diambil yang terbesar, bukan dijumlahkan, supaya cadangan yang sama bisa dipulihkan
 * berkali-kali tanpa terhitung dua kali.
 */
export function mergeRecords(a, b) {
  const knownA = new Set(a.knownIds);
  const knownB = new Set(b.knownIds);
  const knownIds = [...new Set([...a.knownIds, ...b.knownIds])].filter((cardId) => {
    const newer = getNewer(a, b, cardId);
    return newer ? (newer === a ? knownA : knownB).has(cardId) : true;
  });
  const quizByTime = new Map([...a.quizzes, ...b.quizzes].map((quiz) => [quiz.finishedAt, quiz]));

  return {
    version: a.version,
    knownIds,
    answers: Object.fromEntries(
      unionKeys(a.answers, b.answers).map((cardId) => [cardId, mergeAnswer(a, b, cardId)]),
    ),
    reviews: Object.fromEntries(
      unionKeys(a.reviews, b.reviews).map((cardId) => [cardId, getNewer(a, b, cardId).reviews[cardId]]),
    ),
    days: mergeDays(a, b, knownIds.length),
    quizzes: [...quizByTime.values()]
      .sort((x, y) => Date.parse(y.finishedAt) - Date.parse(x.finishedAt))
      .slice(0, MAX_QUIZZES),
  };
}
