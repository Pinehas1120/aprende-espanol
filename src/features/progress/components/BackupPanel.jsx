import { useRef, useState } from "react";
import { downloadTextFile } from "../../../services/fileDownload.js";
import { createBackup, parseBackup } from "../utils/backup.js";

async function readBackupFile(file) {
  try {
    return parseBackup(await file.text());
  } catch {
    return { error: "Berkasnya tidak bisa dibaca. Coba pilih lagi." };
  }
}

/** `onRestore(record)` menggabungkan cadangan ke progres perangkat ini dan mengembalikan hasilnya. */
export function BackupPanel({ record, onRestore }) {
  const inputRef = useRef(null);
  const [message, setMessage] = useState(null);

  const download = () => {
    const backup = createBackup(record, new Date());
    downloadTextFile(backup);
    setMessage({ text: `Berkas ${backup.fileName} dibuat. Cek folder unduhanmu.` });
  };

  const restore = async (event) => {
    const input = event.target;
    const [file] = input.files;
    if (!file) return;
    const { record: backup, error } = await readBackupFile(file);
    input.value = ""; // Supaya berkas yang sama bisa dipilih lagi
    if (error) {
      setMessage({ text: error, isError: true });
      return;
    }
    const merged = onRestore(backup);
    setMessage({ text: `Cadangan sudah digabungkan. Sekarang ${merged.knownIds.length} kartu hafal di perangkat ini.` });
  };

  return (
    <section className="panel backup-panel">
      <h2>Cadangkan dan pulihkan</h2>
      <p className="hint">
        Untuk pindah antara laptop dan ponsel: unduh cadangan di sini, kirim berkasnya ke perangkat lain, lalu pulihkan
        di halaman ini. Memulihkan menggabungkan kedua catatan. Untuk setiap kartu, yang berlaku adalah yang terakhir
        kamu pelajari.
      </p>
      <div className="button-row">
        <button type="button" className="button primary" onClick={download}>
          Unduh cadangan
        </button>
        <button type="button" className="button" onClick={() => inputRef.current.click()}>
          Pulihkan dari berkas
        </button>
        {/* Tanpa `accept`: sebagian ponsel tidak mengenali .json dari aplikasi pesan, lalu berkasnya tidak bisa dipilih */}
        <input ref={inputRef} type="file" hidden aria-label="Berkas cadangan progres" onChange={restore} />
      </div>
      <div role="status">
        {message && <p className={message.isError ? "notice" : "hint"}>{message.text}</p>}
      </div>
    </section>
  );
}
