import assert from "node:assert/strict";
import { test } from "node:test";
import { toNarration } from "../src/features/pronunciation/utils/narration.js";
import { chooseIndonesianVoice } from "../src/features/pronunciation/utils/voices.js";
import { CARDS, getCardDetailsHtml, getLessonHtml, TOPICS } from "../src/features/vocabulary/index.js";

const MAX_LENGTH = 180; // Suara daring Chrome berhenti setelah sekitar 15 detik

const lessons = TOPICS.flatMap((topic) => topic.categories).map((category) => getLessonHtml(category.id));
const explanations = [...new Set([...lessons, ...CARDS.map(getCardDetailsHtml)].filter(Boolean))];

test("penjelasan dibaca dengan suara Indonesia dan contohnya dengan suara Spanyol", () => {
  assert.deepEqual(toNarration('<span lang="es"><b>Hay</b></span> = “ada”: <span lang="es">Hay un bar</span>.'), [
    { lang: "es", text: "Hay" },
    { lang: "id", text: "ada" },
    { lang: "es", text: "Hay un bar" },
  ]);
});

test("tabel konjugasi dibaca per baris, akhiran tebal tidak memutus kata", () => {
  const segments = toNarration(getLessonHtml("infinitive-ar"));
  const table = segments.slice(segments.findIndex(({ lang }) => lang === "es"));
  assert.ok(table.every(({ lang }) => lang === "es"));
  assert.ok(segments.some(({ text }) => text === "él, ella, usted, habla"));
});

test("setiap materi bisa dibacakan tanpa tanda, lambang, atau ucapan yang terlalu panjang", () => {
  assert.ok(explanations.length > 30);
  for (const html of explanations) {
    assert.doesNotMatch(html, /[{}]/);
    const segments = toNarration(html);
    assert.ok(segments.length > 0);
    for (const { lang, text } of segments) {
      assert.ok(["id", "es"].includes(lang));
      assert.doesNotMatch(text, /[<>=+→/()|“”{}]|^[,.:; -]/, text);
      assert.ok(text.length <= MAX_LENGTH, text);
    }
  }
});

test("tanda tambah dan panah di antara dua contoh Spanyol tetap diucapkan", () => {
  assert.deepEqual(toNarration('<span lang="es">-ar</span> → <span lang="es">-ando</span>').map(({ text }) => text), [
    "ar",
    "menjadi",
    "ando",
  ]);
});

test("kode lama bahasa Indonesia di Android dikenali", () => {
  const voice = (name, lang) => ({ name, lang, localService: true, default: false });
  assert.equal(chooseIndonesianVoice([voice("Helena", "es-ES"), voice("Android", "in_ID")]).name, "Android");
  assert.equal(chooseIndonesianVoice([voice("Helena", "es-ES")]), null);
});
