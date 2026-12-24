import { classNames } from "../utils/classNames.js";

// Ukuran relatif terhadap .card-image. Makin panjang angkanya, makin kecil hurufnya, supaya tetap muat.
function numberScale(length) {
  if (length <= 3) return 1.125;
  return length <= 7 ? 0.8 : 0.62;
}

/** Gambar kartu: emoji, atau angka pada topik Números. Ukuran dasarnya diatur lewat CSS. */
export function CardImage({ card }) {
  const isNumber = /^[\d.]+$/.test(card.image);
  return (
    <div className={classNames("card-image", isNumber && "number")}>
      <span style={isNumber ? { fontSize: `${numberScale(card.image.length)}em` } : undefined}>{card.image}</span>
    </div>
  );
}
