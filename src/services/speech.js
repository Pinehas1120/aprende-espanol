// Suara berasal dari mesin bicara di browser atau perangkat. Tidak perlu akun atau kunci API.
const synthesis = typeof window === "undefined" ? undefined : window.speechSynthesis;
const STOPPED_ERRORS = ["canceled", "interrupted"];

// Disimpan di sini karena sebagian browser membuang ucapan yang belum selesai bila tidak ada yang merujuknya
let currentUtterance = null;

export const isSpeechSupported = () => Boolean(synthesis);
export const getVoices = () => synthesis?.getVoices() ?? [];

/** Daftar suara sering baru tersedia beberapa saat setelah halaman dibuka. */
export function watchVoices(onChange) {
  synthesis?.addEventListener?.("voiceschanged", onChange);
}

export function stopSpeaking() {
  if (!currentUtterance) return;
  currentUtterance = null;
  synthesis.cancel();
}

/** Mengucapkan teks dan menghentikan ucapan sebelumnya. `onError` tidak dipanggil bila ucapan sengaja dihentikan. */
export function speak(text, { voice, lang, rate, onError }) {
  stopSpeaking();
  const utterance = new SpeechSynthesisUtterance(text);
  if (voice) utterance.voice = voice;
  utterance.lang = lang;
  utterance.rate = rate;
  utterance.onend = () => {
    if (currentUtterance === utterance) currentUtterance = null;
  };
  utterance.onerror = ({ error }) => {
    if (currentUtterance !== utterance) return;
    currentUtterance = null;
    if (!STOPPED_ERRORS.includes(error)) onError();
  };
  currentUtterance = utterance;
  synthesis.speak(utterance);
}
