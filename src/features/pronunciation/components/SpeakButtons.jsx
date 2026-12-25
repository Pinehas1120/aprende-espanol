import { useEffect, useSyncExternalStore } from "react";
import { Icon } from "../../../components/Icon.jsx";
import { useKeyboardShortcuts } from "../../../hooks/useKeyboardShortcuts.js";
import { stopSpeaking } from "../../../services/speech.js";
import { getSpeechStatus, pronounce, subscribeToSpeech } from "../speechStore.js";

const NORMAL_RATE = 0.95;
const SLOW_RATE = 0.6;

/**
 * Tombol dengar untuk teks Spanyol. Pakai `hidden` selama teksnya masih menjadi jawaban yang belum terlihat.
 * Ucapan berhenti saat teksnya berganti.
 */
export function SpeakButtons({ text, hidden = false }) {
  const isMissing = useSyncExternalStore(subscribeToSpeech, getSpeechStatus) === "missing";
  const isAvailable = Boolean(text) && !hidden && !isMissing;
  const play = () => isAvailable && pronounce(text, NORMAL_RATE);

  useEffect(() => stopSpeaking, [text]);
  useKeyboardShortcuts({ d: play, D: play });

  if (!isAvailable) return null;
  return (
    <span className="speak-buttons">
      <button type="button" className="speak-button" aria-label="Dengarkan" title="Dengarkan (tombol D)" onClick={play}>
        <Icon name="volume" />
      </button>
      <button
        type="button"
        className="speak-button"
        aria-label="Dengarkan pelan"
        title="Dengarkan pelan"
        onClick={() => pronounce(text, SLOW_RATE)}
      >
        <span aria-hidden="true">Pelan</span>
      </button>
    </span>
  );
}
