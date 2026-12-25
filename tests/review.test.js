import assert from "node:assert/strict";
import { test } from "node:test";
import { createBackup, parseBackup } from "../src/features/progress/utils/backup.js";
import { mergeRecords } from "../src/features/progress/utils/mergeRecords.js";
import {
  addAnswer,
  addQuiz,
  EMPTY_RECORD,
  markCard,
  normalizeRecord,
} from "../src/features/progress/utils/progressRecord.js";
import { getDueCards, getUpcomingReviews } from "../src/features/progress/utils/reviewQueue.js";
import { getCardsByCategory } from "../src/features/vocabulary/index.js";
import { formatDay } from "../src/utils/dates.js";

const [A, B, C] = getCardsByCategory("0-10").map((card) => card.id);
const day = (offset, hour = 10) => new Date(2026, 11, 25 + offset, hour);
const dueIds = (record, now) => getDueCards(record, now).map((card) => card.id);

test("jarak ulangan bertambah setiap kali benar pada waktunya, melewati akhir bulan dan tahun", () => {
  let record = EMPTY_RECORD;
  let offset = 0;
  for (const interval of [1, 3, 7, 14, 30, 60, 60]) {
    record = addAnswer(record, A, true, day(offset));
    assert.deepEqual(dueIds(record, day(offset + interval - 1, 23)), []);
    assert.deepEqual(dueIds(record, day(offset + interval, 0)), [A]);
    offset += interval;
  }
});

test("mengulang sebelum waktunya tidak memperpanjang jarak", () => {
  let record = addAnswer(EMPTY_RECORD, A, true, day(0));
  record = addAnswer(record, A, true, day(0, 12));
  record = markCard(record, A, true, day(0, 13));
  assert.deepEqual(dueIds(record, day(1)), [A]);
});

test("kartu yang salah kembali ke awal dan diulang hari itu juga", () => {
  let record = addAnswer(EMPTY_RECORD, A, true, day(0));
  record = addAnswer(record, A, true, day(1));
  record = addAnswer(record, A, false, day(4));
  assert.deepEqual(dueIds(record, day(4)), [A]);
  record = addAnswer(record, A, true, day(4, 12));
  assert.deepEqual(getUpcomingReviews(record, day(4)), [{ dayKey: "2026-12-30", count: 1 }]);
});

test("kartu yang lebih sering salah didahulukan, kartu baru tidak ikut", () => {
  let record = markCard(EMPTY_RECORD, A, true, day(-5));
  record = addAnswer(record, B, false, day(0));
  record = addAnswer(addAnswer(record, C, false, day(0)), C, false, day(0));
  assert.deepEqual(dueIds(record, day(0)), [C, B, A]);
  assert.deepEqual(dueIds(EMPTY_RECORD, day(0)), []);
});

test("progres lama tanpa jadwal tetap utuh dan langsung bisa diulang", () => {
  const old = {
    version: 1,
    knownIds: [A],
    answers: { [B]: { correct: 0, wrong: 2, isLastCorrect: false } },
    days: { "2026-12-24": { correct: 0, wrong: 2, known: 1 } },
    quizzes: [],
  };
  const record = normalizeRecord(old);
  assert.deepEqual(record, { ...old, reviews: {} });
  assert.deepEqual(dueIds(record, day(0)), [B, A]);
  assert.deepEqual(dueIds(addAnswer(record, A, true, day(0)), day(2)), [B]);
});

test("jadwal yang rusak dibuang", () => {
  const reviewedAt = day(0).toISOString();
  const good = { level: 1, dueOn: "2026-12-26", reviewedAt };
  const reviews = {
    [A]: good,
    a: { ...good, level: 99 },
    b: { ...good, dueOn: "2026-02-31" },
    c: { ...good, reviewedAt: "?" },
    d: null,
  };
  assert.deepEqual(normalizeRecord({ reviews }).reviews, { [A]: good });
});

test("cadangan bisa dibaca kembali tanpa ada yang hilang", () => {
  let record = addAnswer(EMPTY_RECORD, A, true, day(0));
  record = addQuiz(record, { topicId: "numbers", correct: 1, total: 1 }, day(0));
  const { fileName, text } = createBackup(record, day(0));
  assert.equal(fileName, "la-rutina-progres-2026-12-25.json");
  assert.deepEqual(parseBackup(text), { record });
  assert.deepEqual(mergeRecords(EMPTY_RECORD, record), record);
  assert.deepEqual(mergeRecords(record, record), record);
});

test("berkas lain ditolak", () => {
  const newer = JSON.stringify({ app: "la-rutina", progress: { version: 2 } });
  for (const text of ["", "bukan json", "null", "[]", "{}", '{"app":"la-rutina"}', newer]) {
    const result = parseBackup(text);
    assert.ok(result.error, text);
    assert.equal(result.record, undefined);
  }
});

test("menggabungkan dua perangkat memakai status terakhir setiap kartu", () => {
  let laptop = addAnswer(EMPTY_RECORD, A, true, day(0));
  laptop = addAnswer(laptop, B, true, day(0));
  laptop = addQuiz(laptop, { topicId: "numbers", correct: 2, total: 2 }, day(0));
  let phone = addAnswer(EMPTY_RECORD, A, false, day(1));
  phone = markCard(phone, C, true, day(1));
  phone = addQuiz(phone, { topicId: "numbers", correct: 0, total: 1 }, day(1));

  for (const merged of [mergeRecords(laptop, phone), mergeRecords(phone, laptop)]) {
    assert.deepEqual(new Set(merged.knownIds), new Set([B, C]));
    assert.deepEqual(merged.reviews[A], phone.reviews[A]);
    assert.equal(merged.answers[A].isLastCorrect, false);
    assert.deepEqual(merged.quizzes.map((quiz) => quiz.total), [1, 2]);
    assert.equal(merged.days["2026-12-26"].known, 2);
    assert.deepEqual(mergeRecords(merged, phone), merged);
  }
});

test("menggabungkan catatan lama tanpa jadwal tidak menghapus kartu hafal", () => {
  const old = { ...EMPTY_RECORD, knownIds: [A] };
  const current = markCard(EMPTY_RECORD, B, true, day(0));
  assert.deepEqual(new Set(mergeRecords(current, old).knownIds), new Set([A, B]));
});

test("besok ditulis sebagai Besok", () => {
  assert.equal(formatDay("2026-12-26", day(0)), "Besok");
});
