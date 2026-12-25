import assert from "node:assert/strict";
import { test } from "node:test";
import { chooseSpanishVoice, toSpokenText } from "../src/features/pronunciation/utils/spanishVoice.js";
import { CARDS } from "../src/features/vocabulary/index.js";

const voice = (name, lang, localService = true) => ({ name, lang, localService, default: false });
const chosenName = (voices, options) => chooseSpanishVoice(voices, options)?.name;

test("aksen Spanyol didahulukan, juga dibanding suara Amerika Latin yang lebih jernih", () => {
  const voices = [voice("Google español de Estados Unidos", "es-US", false), voice("Helena", "es-ES")];
  assert.equal(chosenName(voices), "Helena");
  assert.equal(chosenName([voice("Paulina", "es-MX"), voice("Android", "es_ES")]), "Android");
});

test("suara jernih didahulukan, suara karakter dihindari", () => {
  const voices = [voice("Eddy (Spanish (Spain))", "es-ES"), voice("Mónica", "es-ES")];
  assert.equal(chosenName(voices), "Mónica");
  const online = [...voices, voice("Google español", "es-ES", false)];
  assert.equal(chosenName(online), "Google español");
  assert.equal(chosenName(online, { localOnly: true }), "Mónica");
});

test("suara bahasa lain tidak pernah dipakai", () => {
  assert.equal(chooseSpanishVoice([voice("Damayanti", "id-ID"), voice("Eesti", "est-EE")]), null);
});

test("teks yang diucapkan tidak memuat garis miring", () => {
  assert.equal(toSpokenText("él / ella / usted habla"), "él, ella, usted habla");
  for (const { spanish } of CARDS) assert.doesNotMatch(toSpokenText(spanish), /[/_()]/);
});
