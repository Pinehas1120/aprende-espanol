// Pola [ejaan benar, jebakan yang pasti salah]. Hanya pola pertama yang cocok yang dipakai.
const SPELLING_TRAPS = [
  [/^cien$/, "ciento"],
  [/^mil$/, "un mil"],
  [/^ciento /, "cien "],
  [/^cien /, "ciento "],
  [/^quinientos/, "cincocientos"],
  [/^setecientos/, "sietecientos"],
  [/^novecientos/, "nuevecientos"],
  [/^un millón/, "un millones"],
  [/^(dos|tres|cinco|siete|diez) millones/, "$1 millón"],
];

/** Ejaan salah yang masuk akal untuk sebuah angka, atau null. */
export function misspellNumber(spelling) {
  const trap = SPELLING_TRAPS.find(([pattern]) => pattern.test(spelling));
  return trap ? spelling.replace(...trap) : null;
}
