import { getVoices, isSpeechSupported, speak, stopSpeaking, watchVoices } from "../../services/speech.js";
import { toNarration } from "./utils/narration.js";
import { chooseIndonesianVoice, chooseSpanishVoice } from "./utils/voices.js";

const LANGUAGES = {
  id: { chooseVoice: chooseIndonesianVoice, defaultLang: "id-ID", rate: 1 },
  es: { chooseVoice: chooseSpanishVoice, defaultLang: "es-ES", rate: 0.9 },
};

/**
 * - playingId: panel yang sedang dibacakan, atau null
 * - failedId: panel yang terakhir gagal dibacakan, atau null
 * - isAvailable: false bila perangkat tidak punya suara Indonesia atau Spanyol
 */
let state = { playingId: null, failedId: null, isAvailable: hasVoices() };
const listeners = new Set();

function setState(changes) {
  state = { ...state, ...changes };
  listeners.forEach((listener) => listener());
}

function hasVoices() {
  if (!isSpeechSupported()) return false;
  const voices = getVoices();
  // Daftar suara yang masih kosong berarti belum dimuat, bukan tidak ada
  return !voices.length || Object.values(LANGUAGES).every(({ chooseVoice }) => chooseVoice(voices));
}

export const getNarrationState = () => state;

export function subscribeToNarration(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Membacakan materi: penjelasannya dengan suara Indonesia, contohnya dengan suara Spanyol. */
export function narrate(id, html) {
  const segments = toNarration(html);

  // Suara daring yang gagal dicoba lagi dengan suara di perangkat, dan sisanya memakai suara itu juga
  const playFrom = (index, localOnly) => {
    if (index === segments.length) {
      setState({ playingId: null });
      return;
    }
    const { lang, text } = segments[index];
    const { chooseVoice, defaultLang, rate } = LANGUAGES[lang];
    const voices = getVoices();
    const voice = chooseVoice(voices, { localOnly });
    // Tanpa suara yang cocok, browser akan membacanya dengan suara bahasa lain
    if (voices.length && !voice) {
      setState({ playingId: null, failedId: id });
      return;
    }
    speak(text, {
      voice,
      lang: voice?.lang ?? defaultLang,
      rate,
      onEnd: () => playFrom(index + 1, localOnly),
      onStop: () => setState({ playingId: null }),
      onError: () => {
        if (voice && !voice.localService && !localOnly) playFrom(index, true);
        else setState({ playingId: null, failedId: id });
      },
    });
  };

  stopSpeaking();
  setState({ playingId: id, failedId: null });
  playFrom(0, !navigator.onLine);
}

export function stopNarration(id) {
  if (state.playingId === id) stopSpeaking();
}

watchVoices(() => setState({ isAvailable: hasVoices() }));
