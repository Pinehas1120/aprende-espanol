import { classNames } from "../utils/classNames.js";

const REFERENCE_SIZE = 64;

// Makin panjang angkanya, makin kecil hurufnya, supaya tetap muat di kartu
function numberFontSize(length) {
  if (length <= 3) return 72;
  return length <= 7 ? 52 : 40;
}

/** Gambar kartu: emoji, atau angka pada topik Números. */
export function CardImage({ card, size }) {
  const isNumber = /^[\d.]+$/.test(card.image);
  const fontSize = isNumber ? Math.round((numberFontSize(card.image.length) * size) / REFERENCE_SIZE) : size;
  return (
    <div className={classNames("card-image", isNumber && "number")} style={{ fontSize }}>
      {card.image}
    </div>
  );
}
