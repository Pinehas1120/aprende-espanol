/** Mengubah HTML materi menjadi teks biasa untuk prompt AI. */
export const htmlToText = (html) =>
  html
    .replace(/<\/t[dh]>/g, " | ")
    .replace(/<\/tr>|<br>/g, "\n")
    .replace(/<[^>]+>/g, "");
