import { getCard, getCardsByCategory, getChapters, TOPICS } from "../../vocabulary/index.js";

const MIN_ANSWERS = 5; // Di bawah ini, akurasi sebuah bab belum bisa dipercaya
const WEAK_BELOW = 80;

const sumTallies = (tallies) =>
  tallies.reduce((sum, { correct, wrong }) => ({ correct: sum.correct + correct, wrong: sum.wrong + wrong }), {
    correct: 0,
    wrong: 0,
  });

/** { answered, correct, accuracy } dari beberapa hitungan benar/salah. `accuracy` null bila belum ada jawaban. */
export function getAccuracy(tallies) {
  const { correct, wrong } = sumTallies(tallies);
  const answered = correct + wrong;
  return { answered, correct, accuracy: answered ? Math.round((correct / answered) * 100) : null };
}

/** Kartu yang jawaban terakhirnya salah, yang paling sering salah di depan. */
export function getWeakCards({ answers }) {
  return Object.entries(answers)
    .filter(([cardId, answer]) => !answer.isLastCorrect && getCard(cardId))
    .sort(([, a], [, b]) => b.wrong - a.wrong)
    .map(([cardId, { wrong }]) => ({ card: getCard(cardId), wrongCount: wrong }));
}

/** Bab dengan akurasi rendah, yang terlemah di depan: [{ topic, category, answered, accuracy }] */
export function getWeakChapters({ answers }) {
  return TOPICS.flatMap((topic) =>
    getChapters(topic.id)
      .filter((category) => !category.includes)
      .map((category) => {
        const tallies = getCardsByCategory(category.id).flatMap((card) => answers[card.id] ?? []);
        return { topic, category, ...getAccuracy(tallies) };
      }),
  )
    .filter(({ answered, accuracy }) => answered >= MIN_ANSWERS && accuracy < WEAK_BELOW)
    .sort((a, b) => a.accuracy - b.accuracy);
}

/** Hari belajar, terbaru di depan: [{ dayKey, known, answered, accuracy }] */
export function getStudyDays({ days }) {
  return Object.entries(days)
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([dayKey, day]) => ({ dayKey, known: day.known, ...getAccuracy([day]) }));
}
