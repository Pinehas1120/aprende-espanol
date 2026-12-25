/**
 * Mengubah tanda { } di materi menjadi <span lang="es">. Suara pembaca dan pembaca layar
 * memakainya untuk membedakan teks Spanyol dari penjelasan Indonesia. null bila tidak ada materi.
 */
export const renderSpanish = (html) => html?.replaceAll("{", '<span lang="es">').replaceAll("}", "</span>") ?? null;
