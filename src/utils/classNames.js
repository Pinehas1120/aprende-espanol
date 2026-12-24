/** Menggabungkan nama kelas CSS dan membuang nilai kosong. */
export const classNames = (...names) => names.filter(Boolean).join(" ");
