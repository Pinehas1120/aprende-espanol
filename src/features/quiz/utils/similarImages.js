// Kartu La Rutina yang gambarnya mirip. Anggota satu kelompok tidak boleh muncul bersama dalam satu soal.
const SIMILAR_IMAGE_GROUPS = [
  ["salir de noche", "cenar", "ir al bar"],
  ["ir al supermercado", "hacer la compra", "ir de compras"],
  ["despertarse", "levantarse"],
  ["vestirse / ponerse la ropa", "desvestirse / quitarse la ropa"],
  ["acostarse", "dormirse"],
  ["salir de casa", "llegar a casa", "volver a casa"],
  ["estudiar", "leer un libro"],
  ["ir a la escuela", "ir a clase de español"],
  ["ir al trabajo", "trabajar"],
];

export const haveSimilarImages = (cardA, cardB) =>
  SIMILAR_IMAGE_GROUPS.some((group) => group.includes(cardA.spanish) && group.includes(cardB.spanish));
