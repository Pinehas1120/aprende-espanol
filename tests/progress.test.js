import assert from "node:assert/strict";
import { test } from "node:test";
import {
  addAnswer,
  addQuiz,
  EMPTY_RECORD,
  markCard,
  normalizeRecord,
} from "../src/features/progress/utils/progressRecord.js";
import { getAccuracy, getStudyDays, getWeakCards, getWeakChapters } from "../src/features/progress/utils/quizStats.js";
import { getCardsByCategory } from "../src/features/vocabulary/index.js";
import { formatDay } from "../src/utils/dates.js";

const DAY_1 = new Date(2026, 11, 23, 23, 30);
const DAY_2 = new Date(2026, 11, 24, 0, 30);
const CARDS = getCardsByCategory("0-10");

test("jawaban kuis memperbarui status hafal, hitungan kartu, dan hari belajar", () => {
  let record = addAnswer(EMPTY_RECORD, CARDS[0].id, true, DAY_1);
  record = addAnswer(record, CARDS[1].id, true, DAY_1);
  record = addAnswer(record, CARDS[0].id, false, DAY_2);
  assert.deepEqual(record.knownIds, [CARDS[1].id]);
  assert.deepEqual(record.answers[CARDS[0].id], { correct: 1, wrong: 1, isLastCorrect: false });
  assert.deepEqual(getStudyDays(record), [
    { dayKey: "2026-12-24", known: 1, answered: 1, correct: 0, accuracy: 0 },
    { dayKey: "2026-12-23", known: 2, answered: 2, correct: 2, accuracy: 100 },
  ]);
  assert.equal(getAccuracy(Object.values(record.days)).accuracy, 67);
});

test("menandai flashcard tidak dihitung sebagai jawaban kuis", () => {
  const record = markCard(markCard(EMPTY_RECORD, CARDS[0].id, true, DAY_1), CARDS[0].id, true, DAY_1);
  assert.deepEqual(record.knownIds, [CARDS[0].id]);
  assert.equal(getAccuracy(Object.values(record.days)).accuracy, null);
});

test("kartu yang paling sering salah ada di depan, kartu yang sudah benar tidak ikut", () => {
  let record = EMPTY_RECORD;
  for (const [index, isCorrect] of [[0, false], [1, false], [1, false], [2, false], [2, true]]) {
    record = addAnswer(record, CARDS[index].id, isCorrect, DAY_1);
  }
  record = addAnswer(record, "bab-lama:kartu-dihapus", false, DAY_1);
  assert.deepEqual(
    getWeakCards(record).map(({ card, wrongCount }) => [card.id, wrongCount]),
    [
      [CARDS[1].id, 2],
      [CARDS[0].id, 1],
    ],
  );
});

test("bab lemah baru muncul setelah cukup jawaban", () => {
  let record = EMPTY_RECORD;
  for (let index = 0; index < 4; index++) record = addAnswer(record, CARDS[index].id, false, DAY_1);
  assert.deepEqual(getWeakChapters(record), []);
  record = addAnswer(record, CARDS[4].id, true, DAY_1);
  const [chapter] = getWeakChapters(record);
  assert.equal(chapter.category.id, "0-10");
  assert.equal(chapter.accuracy, 20);
});

test("catatan tetap sama setelah disimpan dan dibaca lagi", () => {
  let record = addAnswer(EMPTY_RECORD, CARDS[0].id, true, DAY_1);
  record = addQuiz(record, { topicId: "numbers", correct: 1, total: 1 }, DAY_1);
  assert.deepEqual(normalizeRecord(JSON.parse(JSON.stringify(record))), record);
});

test("data tersimpan yang rusak dibuang tanpa menghapus bagian yang utuh", () => {
  for (const broken of [null, "x", 5, []]) assert.deepEqual(normalizeRecord(broken), EMPTY_RECORD);
  const record = normalizeRecord({
    knownIds: [CARDS[0].id, 7, CARDS[0].id],
    answers: { a: { correct: "1", wrong: 0 }, b: null },
    days: { kemarin: { correct: 1, wrong: 0, known: 1 }, "2026-12-23": { correct: 1, wrong: 0, known: 1 } },
    quizzes: [{ finishedAt: "?", correct: 1, total: 1 }, null],
  });
  assert.deepEqual(record, {
    ...EMPTY_RECORD,
    knownIds: [CARDS[0].id],
    days: { "2026-12-23": { correct: 1, wrong: 0, known: 1 } },
  });
});

test("tanggal ditulis dalam bahasa Indonesia", () => {
  assert.equal(formatDay("2026-12-24", DAY_2), "Hari ini");
  assert.equal(formatDay("2026-12-23", DAY_2), "Kemarin");
  assert.match(formatDay("2026-12-20", DAY_2), /20 Des/);
});
