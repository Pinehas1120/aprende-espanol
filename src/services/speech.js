// Suara berasal dari mesin bicara di browser atau perangkat. Tidak perlu akun atau kunci API.
const synthesis = typeof window === "undefined" ? undefined : window.speechSynthesis;
const STOPPED_ERRORS = ["canceled", "interrupted"];

// Disimpan di sini karena sebagian browser membuang ucapan yang belum selesai bila tidak ada yang merujuknya
// { utterance, onStop } yang sedang diucapkan
let currentUtterance = null;

export const isSpeechSupported = () => Boolean(synthesis);
export const getVoices = () => synthesis?.getVoices() ?? [];

/** Daftar suara sering baru tersedia beberapa saat setelah halaman dibuka. */
export function watchVoices(onChange) {
  synthesis?.addEventListener?.("voiceschanged", onChange);
}

export function stopSpeaking() {
  if (!currentUtterance) return;
  const { onStop } = currentUtterance;
  currentUtterance = null;
  synthesis.cancel();
  onStop?.();
}

/**
 * Mengucapkan teks dan menghentikan ucapan sebelumnya. Tepat satu yang dipanggil di akhir:
 * `onEnd` bila selesai, `onError` bila gagal, atau `onStop` bila dihentikan atau diganti ucapan lain.
 */
export function speak(text, { voice, lang, rate, onEnd, onError, onStop }) {
  stopSpeaking();
  const utterance = new SpeechSynthesisUtterance(text);
  if (voice) utterance.voice = voice;
  utterance.lang = lang;
  utterance.rate = rate;
  utterance.onend = () => {
    if (currentUtterance?.utterance !== utterance) return;
    currentUtterance = null;
    onEnd?.();
  };
  utterance.onerror = ({ error }) => {
    if (currentUtterance?.utterance !== utterance) return;
    currentUtterance = null;
    if (STOPPED_ERRORS.includes(error)) onStop?.();
    else onError();
  };
  currentUtterance = { utterance, onStop };
  synthesis.speak(utterance);
}
