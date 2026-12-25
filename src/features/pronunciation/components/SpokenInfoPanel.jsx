import { useEffect, useId, useSyncExternalStore } from "react";
import { Icon } from "../../../components/Icon.jsx";
import { InfoPanel } from "../../../components/InfoPanel.jsx";
import { getNarrationState, narrate, stopNarration, subscribeToNarration } from "../narrationStore.js";

const UNAVAILABLE =
  "Penjelasan belum bisa dibacakan: browser ini tidak punya suara Indonesia dan Spanyol sekaligus. Coba buka di Edge atau Chrome.";
const FAILED = "Penjelasan gagal dibacakan. Periksa koneksi internet, lalu coba lagi.";

/** InfoPanel dengan tombol untuk membacakan isinya. Suara berhenti saat panelnya ditutup atau hilang. */
export function SpokenInfoPanel({ title, html, hidden = false }) {
  const id = useId();
  const { playingId, failedId, isAvailable } = useSyncExternalStore(subscribeToNarration, getNarrationState);
  const isPlaying = playingId === id;

  useEffect(() => () => stopNarration(id), [id, html, hidden]);

  return (
    <InfoPanel
      title={title}
      html={html}
      hidden={hidden}
      onToggle={(event) => !event.currentTarget.open && stopNarration(id)}
    >
      {isAvailable && (
        <button
          type="button"
          className="button narrate-button"
          onClick={() => (isPlaying ? stopNarration(id) : narrate(id, html))}
        >
          <Icon name={isPlaying ? "stop" : "volume"} />
          {isPlaying ? "Berhenti" : "Dengarkan penjelasan"}
        </button>
      )}
      {!isAvailable && <p className="speech-notice">{UNAVAILABLE}</p>}
      {failedId === id && (
        <p className="speech-notice" role="status">
          {FAILED}
        </p>
      )}
    </InfoPanel>
  );
}
