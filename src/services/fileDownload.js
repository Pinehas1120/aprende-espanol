const REVOKE_DELAY_MS = 60_000; // Safari baru membaca berkasnya beberapa saat setelah diklik

/** Menyimpan teks sebagai berkas unduhan di perangkat pengguna. */
export function downloadTextFile({ fileName, text }) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), REVOKE_DELAY_MS);
}
