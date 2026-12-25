import { getVoices, isSpeechSupported, speak, watchVoices } from "../../services/speech.js";
import { chooseSpanishVoice, getVoiceLanguage, SPAIN, toSpokenText } from "./utils/spanishVoice.js";

/**
 * Keadaan suara di perangkat ini:
 * - ready: ada suara aksen Spanyol, atau daftar suara belum tersedia
 * - otherAccent: hanya ada suara Spanyol Amerika Latin
 * - missing: tidak ada suara bahasa Spanyol
 * - failed: pemutaran terakhir gagal
 */
let status = "ready";
const listeners = new Set();

function setStatus(next) {
  if (next === status) return;
  status = next;
  listeners.forEach((listener) => listener());
}

function readStatus() {
  if (!isSpeechSupported()) return "missing";
  const voices = getVoices();
  if (!voices.length) return "ready";
  const voice = chooseSpanishVoice(voices);
  if (!voice) return "missing";
  return getVoiceLanguage(voice) === SPAIN ? "ready" : "otherAccent";
}

export const getSpeechStatus = () => status;

export function subscribeToSpeech(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Mengucapkan teks kartu. Suara daring yang gagal dicoba sekali lagi dengan suara di perangkat. */
export function pronounce(spanish, rate, localOnly = !navigator.onLine) {
  const voices = getVoices();
  const voice = chooseSpanishVoice(voices, { localOnly });
  // Tanpa suara Spanyol, browser akan memakai suara bahasa lain dan pengucapannya salah
  if (voices.length && !voice) {
    setStatus(localOnly && chooseSpanishVoice(voices) ? "failed" : "missing");
    return;
  }
  setStatus(readStatus());
  speak(toSpokenText(spanish), {
    voice,
    lang: voice?.lang ?? "es-ES",
    rate,
    onError: () => {
      if (voice && !voice.localService && !localOnly) pronounce(spanish, rate, true);
      else setStatus("failed");
    },
  });
}

setStatus(readStatus());
watchVoices(() => setStatus(readStatus()));
