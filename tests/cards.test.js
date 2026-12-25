import assert from "node:assert/strict";
import { test } from "node:test";
import { createQuestion, getAnswer } from "../src/features/quiz/utils/createQuestion.js";
import { haveSimilarImages } from "../src/features/quiz/utils/similarImages.js";
import { CARDS, getCardsByCategory, getCardsByTopic, TOPICS } from "../src/features/vocabulary/index.js";

// Naikkan saat menambah kartu, jangan diturunkan
const EXPECTED_CARDS = { routine: 46, numbers: 83, verbs: 108, "ser-estar": 46, travel: 110 };
const QUESTION_SAMPLES = 50; // Pilihan kuis diacak, jadi tiap kartu diuji berulang kali

test("jumlah kartu tiap topik tidak berkurang", () => {
  const actual = Object.fromEntries(TOPICS.map(({ id }) => [id, getCardsByTopic(id).length]));
  assert.deepEqual(actual, EXPECTED_CARDS);
  assert.equal(
    CARDS.length,
    Object.values(EXPECTED_CARDS).reduce((sum, count) => sum + count, 0),
  );
});

test("setiap kartu lengkap dan tidak ada yang ganda", () => {
  for (const card of CARDS) {
    assert.ok(card.spanish && card.indonesian && card.image, `kartu tidak lengkap: ${card.id}`);
  }
  assert.equal(new Set(CARDS.map((card) => card.id)).size, CARDS.length);
});

test("setiap kategori berisi kartu", () => {
  for (const category of TOPICS.flatMap((topic) => topic.categories)) {
    assert.ok(getCardsByCategory(category.id).length > 0, `kategori kosong: ${category.id}`);
  }
});

test("setiap soal punya 4 pilihan berbeda dan tepat satu yang benar", () => {
  for (const card of CARDS) {
    for (let sample = 0; sample < QUESTION_SAMPLES; sample++) {
      const { options } = createQuestion(card);
      const texts = options.map((option) => option.text);
      assert.equal(new Set(texts).size, 4, `${card.id}: ${texts.join(" / ")}`);
      const correct = options.filter((option) => option.isCorrect);
      assert.deepEqual(
        correct.map((option) => option.text),
        [getAnswer(card)],
      );
    }
  }
});

test("pengecoh De viaje sejenis dan artinya tidak terlalu dekat dengan jawaban", () => {
  for (const card of getCardsByTopic("travel")) {
    for (let sample = 0; sample < QUESTION_SAMPLES; sample++) {
      for (const { card: other, isCorrect } of createQuestion(card).options) {
        if (isCorrect) continue;
        assert.equal(other.kind, card.kind);
        assert.ok(!card.similarTo?.includes(other.spanish) && !other.similarTo?.includes(card.spanish), card.id);
      }
    }
  }
});

test("setiap similarTo menunjuk kartu yang ada di kategori yang sama", () => {
  for (const card of getCardsByTopic("travel")) {
    const siblings = getCardsByCategory(card.category).map((other) => other.spanish);
    for (const spanish of card.similarTo ?? []) assert.ok(siblings.includes(spanish), `${card.id}: ${spanish}`);
  }
});

test("gambar La Rutina yang mirip tidak muncul dalam satu soal", () => {
  for (const card of getCardsByTopic("routine")) {
    for (let sample = 0; sample < QUESTION_SAMPLES; sample++) {
      const cards = createQuestion(card).options.map((option) => option.card);
      const hasClash = cards.some((a, i) => cards.slice(i + 1).some((b) => haveSimilarImages(a, b)));
      assert.ok(!hasClash, card.id);
    }
  }
});
