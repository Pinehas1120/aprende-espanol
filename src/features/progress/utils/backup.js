import { toDayKey } from "../../../utils/dates.js";
import { normalizeRecord, VERSION } from "./progressRecord.js";

const APP_ID = "la-rutina";

export const createBackup = (record, now) => ({
  fileName: `la-rutina-progres-${toDayKey(now)}.json`,
  text: JSON.stringify({ app: APP_ID, exportedAt: now.toISOString(), progress: record }, null, 2),
});

/** Isi berkas cadangan: { record } atau { error } berisi pesan untuk pengguna. */
export function parseBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  if (data?.app !== APP_ID || !Number.isInteger(data.progress?.version)) {
    return { error: "Berkas ini bukan cadangan progres La Rutina, atau isinya rusak. Progresmu tidak berubah." };
  }
  if (data.progress.version > VERSION) {
    return { error: "Cadangan ini dibuat oleh versi aplikasi yang lebih baru. Muat ulang halaman, lalu coba lagi." };
  }
  return { record: normalizeRecord(data.progress) };
}
