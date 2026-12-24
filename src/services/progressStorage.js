// Progres hanya disimpan di browser perangkat ini. Tidak ada data yang dikirim ke server.
const STORAGE_KEY = "la-rutina:progress";
const PROBE_KEY = `${STORAGE_KEY}:probe`;

/** false bila browser menolak penyimpanan, misalnya karena data situs diblokir. */
export function canSaveProgress() {
  try {
    localStorage.setItem(PROBE_KEY, "1");
    localStorage.removeItem(PROBE_KEY);
    return true;
  } catch {
    return false;
  }
}

/** Isi yang tersimpan, atau null bila belum ada atau tidak bisa dibaca. */
export function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

/** true bila berhasil tersimpan. */
export function writeProgress(record) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

/** Memanggil `onChange` saat tab lain mengubah progres. Mengembalikan fungsi untuk berhenti. */
export function watchProgress(onChange) {
  const handleStorage = (event) => {
    // key null berarti seluruh penyimpanan dihapus
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}
