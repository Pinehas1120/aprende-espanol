// Catatan tata bahasa di bawah kartu. HTML statis tepercaya, ditampilkan lewat InfoPanel.
// Teks Spanyol diapit { }, supaya dibacakan dengan suara Spanyol (lihat ../spanishMarkup.js).
export const GRAMMAR_NOTES = {
  cienCiento:
    "{<b>Cien</b>} dipakai untuk 100 tepat, dan sebelum kata benda atau sebelum {<i>mil</i> / <i>millones</i>}: {cien euros, cien mil, cien millones}.<br>{<b>Ciento</b>} dipakai bila diikuti angka lain: {ciento uno} (101), {ciento cincuenta} (150), {ciento veinticinco mil} (125.000).<br>Setelah {ciento} tidak ada {“y”}: {ciento cincuenta}, bukan {“ciento y cincuenta”}.",
  hundreds:
    "Ratusan 200–900 ikut gender kata bendanya.<br>Maskulin: {doscient<b>os</b> euros, trescient<b>os</b> libros}.<br>Feminin: {doscient<b>as</b> personas, quinient<b>as</b> casas}.<br>{<i>Cien</i>} dan {<i>mil</i>} tidak pernah berubah: {cien personas, mil personas}.",
  millions:
    "{<i>Millón</i>} adalah kata benda, jadi sebelum kata benda lain perlu {<b>de</b>}: {un millón <b>de</b> euros, dos millones <b>de</b> personas}.<br>Kalau masih ada angka sesudahnya, {“de”} tidak dipakai: {un millón quinientos mil euros}.<br>Bandingkan dengan {<i>mil</i>} yang tidak pakai {“de”}: {mil euros}.",
  one: "Saat menghitung: {uno, dos, tres}.<br>Sebelum kata benda maskulin jadi {<b>un</b>}: {un libro, un café}.<br>Sebelum kata benda feminin jadi {<b>una</b>}: {una casa, una persona}.",
  twentyOne:
    "Saat menghitung: {veintiuno}.<br>Sebelum kata benda maskulin jadi {<b>veintiún</b>} (pakai aksen): {veintiún euros, veintiún años}.<br>Sebelum kata benda feminin jadi {<b>veintiuna</b>}: {veintiuna personas, veintiuna casas}.<br>Pola yang sama: {treinta y un euros, treinta y una personas}.",
  lunch:
    "Di Spanyol, makan siang (sekitar pukul 14.00) biasanya disebut {<b>comer</b>}: {¿A qué hora comes?}<br>Di sebagian daerah Spanyol, {<b>almorzar</b>} berarti makan ringan menjelang siang (sekitar pukul 11.00), walaupun ada juga yang memakainya untuk makan siang.<br>Di Amerika Latin, {<b>almorzar</b>} = makan siang, sedangkan {<b>comer</b>} = makan secara umum.",
  cycling:
    "{<b>Montar en bici</b>} dan {<b>ir en bici</b>} sama-sama umum di Spanyol.<br>{Montar en bici} = kegiatan bersepeda: {Me gusta montar en bici}.<br>{Ir en bici} = pergi ke suatu tempat dengan sepeda: {Voy al trabajo en bici}.",
};

// Kartu (menurut teks Spanyolnya) yang memakai catatan di atas
export const NOTE_BY_WORD = {
  cien: "cienCiento",
  "ciento uno": "cienCiento",
  "ciento cincuenta": "cienCiento",
  "cien mil": "cienCiento",
  "ciento veinticinco mil": "cienCiento",
  "seiscientos cincuenta y siete mil ciento veintitrés": "cienCiento",
  doscientos: "hundreds",
  trescientos: "hundreds",
  cuatrocientos: "hundreds",
  quinientos: "hundreds",
  seiscientos: "hundreds",
  setecientos: "hundreds",
  ochocientos: "hundreds",
  novecientos: "hundreds",
  "un millón": "millions",
  "dos millones": "millions",
  "tres millones": "millions",
  "cinco millones": "millions",
  "diez millones": "millions",
  uno: "one",
  veintiuno: "twentyOne",
  "comer / almorzar": "lunch",
  "montar en bici": "cycling",
};
