import { useSyncExternalStore } from "react";
import { getSpeechStatus, subscribeToSpeech } from "../speechStore.js";

const MESSAGES = {
  missing:
    "Audio belum tersedia: browser ini tidak menemukan suara bahasa Spanyol. Coba buka di Chrome atau Edge, atau tambahkan “Español (España)” di pengaturan text-to-speech perangkat.",
  otherAccent:
    "Audio memakai aksen Amerika Latin, karena suara “Español (España)” belum ada di perangkat ini. Bunyi c/z-nya berbeda dari di Spanyol.",
  failed: "Audio gagal diputar. Periksa koneksi internet, lalu coba lagi.",
};

/** Memberi tahu bila audio tidak bisa diputar atau aksennya bukan dari Spanyol. */
export function SpeechNotice({ onlyFailure = false }) {
  const status = useSyncExternalStore(subscribeToSpeech, getSpeechStatus);
  const message = onlyFailure && status !== "failed" ? null : MESSAGES[status];
  return message ? (
    <p className="speech-notice" role="status">
      {message}
    </p>
  ) : null;
}
