export const SPAIN = "es-es";

const CLEAR_VOICE = /natural|premium|enhanced|mejorada|google|siri/i;
// Suara karakter bawaan Apple, terdengar seperti robot
const CHARACTER_VOICE = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;

// Android menulis "es_ES", browser lain "es-ES"
export const getVoiceLanguage = (voice) => voice.lang.replace("_", "-").toLowerCase();

const isSpanish = (voice) => /^es(-|$)/.test(getVoiceLanguage(voice));
// "in" adalah kode lama bahasa Indonesia, masih dipakai sebagian Android
const isIndonesian = (voice) => /^(id|in)(-|$)/.test(getVoiceLanguage(voice));

function scoreVoice(voice) {
  let score = getVoiceLanguage(voice) === SPAIN ? 100 : 0;
  if (CLEAR_VOICE.test(voice.name)) score += 10;
  if (CHARACTER_VOICE.test(voice.name)) score -= 10;
  if (voice.default) score += 1;
  return score;
}

function chooseVoice(voices, isLanguage, localOnly) {
  const candidates = voices.filter((voice) => isLanguage(voice) && (!localOnly || voice.localService));
  return candidates.reduce(
    (best, voice) => (best && scoreVoice(best) >= scoreVoice(voice) ? best : voice),
    null,
  );
}

/** Suara Spanyol terbaik: aksen Spanyol dulu, lalu yang paling jernih. null bila tidak ada suara bahasa Spanyol. */
export const chooseSpanishVoice = (voices, { localOnly = false } = {}) => chooseVoice(voices, isSpanish, localOnly);

/** Suara Indonesia yang paling jernih, atau null. */
export const chooseIndonesianVoice = (voices, { localOnly = false } = {}) =>
  chooseVoice(voices, isIndonesian, localOnly);

/** Garis miring antara pilihan kata dibaca sebagai jeda, bukan sebagai kata "barra". */
export const toSpokenText = (spanish) => spanish.replace(/\s*\/\s*/g, ", ");
