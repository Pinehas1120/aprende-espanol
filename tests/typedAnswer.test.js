import assert from "node:assert/strict";
import { test } from "node:test";
import { createQuestion, getAnswer } from "../src/features/quiz/utils/createQuestion.js";
import { getAcceptedAnswers, gradeTypedAnswer } from "../src/features/quiz/utils/typedAnswer.js";
import { CARDS, getCard } from "../src/features/vocabulary/index.js";

const grade = (cardId, typed) => {
  const { isCorrect, isAlmost } = gradeTypedAnswer(getCard(cardId), typed);
  if (isCorrect) return "benar";
  return isAlmost ? "hampir" : "salah";
};

test("jawaban di setiap kartu diterima, juga dengan huruf besar dan tanda baca", () => {
  for (const card of CARDS) {
    for (const answer of [getAnswer(card), card.spanish]) {
      assert.ok(gradeTypedAnswer(card, `  ${answer.toUpperCase()}. `).isCorrect, `${card.id}: ${answer}`);
    }
  }
});

test("jawaban tanpa aksen atau ñ dihitung salah, tetapi ditandai hampir", () => {
  for (const card of CARDS) {
    for (const answer of getAcceptedAnswers(card)) {
      const plain = answer.normalize("NFD").replace(/\p{Mn}/gu, "");
      if (plain === answer) continue;
      const { isCorrect, isAlmost } = gradeTypedAnswer(card, plain);
      assert.ok(!isCorrect && isAlmost, `${card.id}: ${plain}`);
    }
  }
});

test("aksen gabungan dari papan ketik tertentu sama dengan aksen biasa", () => {
  assert.equal(grade("11-19:dieciséis", "dieciséis".normalize("NFD")), "benar");
});

test("pilihan pengecoh tidak diterima sebagai jawaban", () => {
  for (const card of CARDS) {
    for (let sample = 0; sample < 20; sample++) {
      for (const option of createQuestion(card).options.filter((item) => !item.isCorrect)) {
        assert.ok(!gradeTypedAnswer(card, option.text).isCorrect, `${card.id}: ${option.text}`);
      }
    }
  }
});

test("kosakata perjalanan boleh tanpa artikel, tetapi artikel yang salah tetap salah", () => {
  assert.equal(grade("restaurant:la cuenta", "cuenta"), "benar");
  assert.equal(grade("restaurant:la cuenta", "el cuenta"), "salah");
  assert.equal(grade("transport:la estación", "estacion"), "hampir");
  assert.equal(grade("directions:¿Dónde está la estación?", "donde esta la estación"), "hampir");
  assert.equal(grade("directions:¿Dónde está la estación?", "dónde está la estación"), "benar");
});

test("salah satu dari dua kata cukup, tetapi potongannya tidak", () => {
  assert.equal(grade("daytime:comer / almorzar", "almorzar"), "benar");
  assert.equal(grade("daytime:coger / tomar el autobús", "coger el autobús"), "benar");
  assert.equal(grade("daytime:coger / tomar el autobús", "tomar el autobus"), "hampir");
  assert.equal(grade("daytime:coger / tomar el autobús", "coger"), "salah");
  assert.equal(grade("pronouns:él / ella", "ella"), "benar");
  assert.equal(grade("pronouns:él / ella", "el"), "hampir");
});

test("subjek boleh ikut ditulis", () => {
  assert.equal(grade("regular:él / ella / usted habla", "ella habla"), "benar");
  assert.equal(grade("regular:él / ella / usted habla", "yo habla"), "salah");
});

test("kata yang salah tetap salah", () => {
  assert.equal(grade("hundreds:quinientos", "cincocientos"), "salah");
  assert.equal(grade("morning-night:ducharse", "duchar"), "salah");
  assert.equal(grade("0-10:uno", "1"), "salah");
});
