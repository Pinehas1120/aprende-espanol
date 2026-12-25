// Isi panel "Materi" per kategori. HTML statis tepercaya, ditampilkan lewat InfoPanel.
// Teks Spanyol diapit { }, supaya dibacakan dengan suara Spanyol (lihat ../spanishMarkup.js).
import { conjugationTable } from "../conjugation.js";

const SER_RULE =
  "{<b>Ser</b>} = siapa atau apa sesuatu itu: identitas, asal, profesi, sifat, ciri fisik, bahan, kepemilikan, jam, hari, tempat acara.";
const ESTAR_RULE =
  "{<b>Estar</b>} = di mana atau bagaimana keadaannya: lokasi, perasaan, kesehatan, kondisi, dan yang sedang dilakukan ({estoy estudiando}).";
const VOSOTROS_NOTE =
  "<b>Spanyol dan Amerika Latin:</b> {<i>vosotros</i>} hanya dipakai di Spanyol. Di Amerika Latin, “kalian” selalu {<i>ustedes</i>}: {ustedes hablan}.";
const REGULAR_RULE =
  "Buang {<b>-ar</b>}, {<b>-er</b>} atau {<b>-ir</b>}, lalu tambahkan akhiran sesuai subjeknya. Bagian tebal adalah akhirannya." +
  conjugationTable("hablar", "comer", "vivir") +
  "Akhiran {-er} dan {-ir} sama, kecuali pada {nosotros} ({com<b>emos</b>, viv<b>imos</b>}) dan {vosotros} ({com<b>éis</b>, viv<b>ís</b>}).<br>" +
  VOSOTROS_NOTE;
const INFINITIVE_INTRO =
  "Semua kata kerja di sini beraturan. Balik kartunya untuk melihat tabel konjugasinya. Polanya sama dengan ini:";
const SER_ESTAR_RULE =
  SER_RULE +
  "<br>" +
  ESTAR_RULE +
  "<br>Tidak selalu soal “permanen atau sementara”: {Madrid <b>está</b> en España}, padahal letaknya tetap.<br>{<b>Hay</b>} = “ada” untuk sesuatu yang baru disebut: {Hay un bar aquí}. Bandingkan: {El bar está aquí}.";

const phraseTable = (rows) =>
  '<div class="table-scroll"><table><tr><th>Pola</th><th>Arti</th></tr>' +
  rows.map(([spanish, meaning]) => `<tr><td>{${spanish}}</td><td>${meaning}</td></tr>`).join("") +
  "</table></div>";
const dialogue = (lines) =>
  "<b>Contoh percakapan:</b><br>" + lines.map(([speaker, line]) => `{<b>${speaker}:</b> ${line}}`).join("<br>");
const USTED_NOTE =
  "Kepada orang yang tidak dikenal, {<b>usted</b>} selalu aman: {¿Puede…?} Di Spanyol orang sering langsung memakai {<b>tú</b>}: {¿Puedes…?}";

// Kunci: id kategori
export const LESSONS = {
  "verbs-all": REGULAR_RULE,
  pronouns:
    "Subjek sering dihilangkan karena akhiran kata kerjanya sudah jelas: {<i>Hablo español</i>} = saya berbicara bahasa Spanyol.<br>{<i>Usted</i>} memakai bentuk {él / ella}, dan {<i>ustedes</i>} memakai bentuk {ellos / ellas}.<br>" +
    VOSOTROS_NOTE,
  "infinitive-ar": INFINITIVE_INTRO + conjugationTable("hablar"),
  "infinitive-er": INFINITIVE_INTRO + conjugationTable("comer"),
  "infinitive-ir": INFINITIVE_INTRO + conjugationTable("vivir"),
  regular: REGULAR_RULE,
  sentences:
    "Cari subjeknya dulu, lalu pilih akhirannya. {La tienda} = {ella}, {mis padres} = {ellos}, {Ana} = {ella}.<br>" + REGULAR_RULE,
  "ir-tener":
    "{<b>Ir</b>} dan {<b>tener</b>} tidak beraturan, jadi perlu dihafal." +
    conjugationTable("ir", "tener") +
    "{<b>Voy a</b>} + infinitif = akan: {Voy a comer} = saya akan makan.<br>{<b>Tener</b>} juga dipakai untuk umur dan rasa: {Tengo 30 años} (umur saya 30 tahun), {tengo hambre} (saya lapar), {tengo sed} (saya haus).",
  "querer-poder":
    "Vokal di akar kata berubah, <b>kecuali</b> pada {nosotros} dan {vosotros}: {querer} e → ie, {poder} o → ue." +
    conjugationTable("querer", "poder") +
    "Setelah {querer} dan {poder}, pakai infinitif: {Quiero pagar, ¿puedo entrar?}<br>Untuk memesan dengan sopan: {Quería un café}.",
  "irregular-yo":
    "Yang istimewa di sini adalah bentuk {<b>yo</b>}." +
    conjugationTable("hacer", "salir", "poner") +
    conjugationTable("venir", "decir", "traer") +
    conjugationTable("dar", "ver") +
    conjugationTable("saber", "conocer") +
    "{Venir} dan {decir} juga berubah vokalnya: {vienes, dices}.<br>{<b>Saber</b>} = tahu fakta atau bisa melakukan: {Sé cocinar}. {<b>Conocer</b>} = kenal orang atau tempat: {Conozco Madrid}.",
  reflexive:
    "Kata kerja refleksif memakai {<b>me, te, se, nos, os, se</b>} di depan kata kerja yang dikonjugasikan." +
    conjugationTable("levantarse") +
    "Sebagian juga berubah vokalnya:" +
    conjugationTable("despertarse", "acostarse", "vestirse"),
  "ser-estar-all": SER_ESTAR_RULE,
  "ser-estar-mixed": SER_ESTAR_RULE,
  "ser-forms": SER_RULE + conjugationTable("ser"),
  "estar-forms": ESTAR_RULE + conjugationTable("estar"),
  "ser-usage":
    SER_RULE + "<br><b>Pengecualian penting:</b> tempat acara berlangsung memakai {ser}. {La fiesta es en mi casa}.",
  "estar-usage":
    ESTAR_RULE + "<br>Bentuk “sedang”: {estar} + {hablando} ({-ar} → {-ando}), {comiendo, viviendo} ({-er} / {-ir} → {-iendo}).",
  "meaning-change":
    "Beberapa kata sifat berubah artinya:" +
    '<div class="table-scroll"><table><tr><th></th><th>{con ser}</th><th>{con estar}</th></tr>' +
    [
      ["aburrido", "membosankan", "merasa bosan"],
      ["listo", "pintar", "siap"],
      ["malo", "buruk, jahat", "sakit"],
      ["rico", "kaya", "enak"],
      ["verde", "hijau", "belum matang"],
    ]
      .map(([adjective, withSer, withEstar]) => `<tr><td>{${adjective}}</td><td>${withSer}</td><td>${withEstar}</td></tr>`)
      .join("") +
    "</table></div>{Estar malo} = sakit terutama dipakai di Spanyol.",
  "travel-all":
    "Empat pola ini cukup untuk banyak situasi. Ganti saja bagian yang tidak tebal:" +
    phraseTable([
      ["<b>Quería</b> un billete.", "Saya ingin … (sopan)"],
      ["<b>¿Puedo</b> pagar?", "Bolehkah saya …? (+ infinitif)"],
      ["<b>¿Hay</b> un bar por aquí?", "Apakah ada …?"],
      ["<b>¿Dónde está</b> el hotel?", "Di mana …?"],
    ]) +
    USTED_NOTE,
  restaurant:
    "Untuk memesan, pakai {<b>quería</b>} atau {<b>para mí</b>}. Pelayan biasanya bertanya per hidangan: {¿De primero? ¿De segundo? ¿Para beber? ¿De postre?}<br>" +
    dialogue([
      ["Camarero", "Hola, ¿qué van a tomar?"],
      ["Tú", "De primero, la ensalada. De segundo, el pollo."],
      ["Camarero", "¿Para beber?"],
      ["Tú", "Agua sin gas, por favor."],
    ]) +
    "<br><b>Jam makan:</b> di Spanyol makan siang biasanya sekitar pukul 14.00 dan makan malam sekitar pukul 21.00, jadi dapur banyak restoran tutup di antaranya.",
  transport:
    "Untuk tujuan tiket, pakai {<b>para</b>}: {un billete para Sevilla}. Untuk jam, pakai {<b>a la</b>} atau {<b>a las</b>}: {a la una, a las nueve}.<br>" +
    dialogue([
      ["Tú", "Quería un billete para Toledo, por favor."],
      ["Taquillero", "¿De ida o de ida y vuelta?"],
      ["Tú", "De ida y vuelta. ¿A qué hora sale el tren?"],
      ["Taquillero", "A las diez y veinte."],
    ]) +
    "<br><b>Spanyol dan Amerika Latin:</b> naik bus di Spanyol = {<i>coger el autobús</i>}. Di banyak negara Amerika Latin {<i>coger</i>} kasar, jadi pakai {<i>tomar</i>}.",
  hotel:
    "Untuk melapor masalah, pakai {<b>no funciona</b>} (satu benda) atau {<b>no funcionan</b>} (lebih dari satu), dan {<b>no hay</b>} bila sesuatu tidak ada.<br>" +
    dialogue([
      ["Tú", "Buenas tardes. Tengo una reserva a nombre de Ana López."],
      ["Recepcionista", "¿Me deja su pasaporte?"],
      ["Tú", "Aquí tiene. ¿Está incluido el desayuno?"],
      ["Recepcionista", "Sí, es de siete a diez."],
    ]) +
    "<br><b>Lantai:</b> {planta baja} = lantai dasar, {primera planta} = satu lantai di atasnya.",
  directions:
    "{<b>Hay</b>} untuk sesuatu yang belum tertentu: {¿Hay una farmacia por aquí?} {<b>Está</b>} untuk tempat yang tertentu: {¿Dónde está la estación?}<br>" +
    "<b>{de} + {el} = {del}</b> dan <b>{a} + {el} = {al}</b>: {al lado del hotel, voy al centro}.<br>" +
    phraseTable([
      ["Siga / Sigue", "Terus (usted / tú)"],
      ["Gire / Gira", "Belok (usted / tú)"],
      ["Coja / Coge", "Ambil (usted / tú)"],
      ["Cruce / Cruza", "Seberangi (usted / tú)"],
    ]) +
    dialogue([
      ["Tú", "Perdone, ¿dónde está la estación?"],
      ["Señora", "Siga todo recto y gire a la derecha."],
      ["Tú", "¿Está lejos?"],
      ["Señora", "No, está a cinco minutos a pie."],
    ]) +
    "<br>Hati-hati: {<b>todo recto</b>} = lurus, {<b>a la derecha</b>} = ke kanan.",
};
