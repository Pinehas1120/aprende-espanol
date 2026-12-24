// Isi panel "Materi" per kategori. HTML statis tepercaya, ditampilkan lewat StaticHtml.
import { conjugationTable } from "../conjugation.js";

const SER_RULE =
  "<b>Ser</b> = siapa atau apa sesuatu itu: identitas, asal, profesi, sifat, ciri fisik, bahan, kepemilikan, jam, hari, tempat acara.";
const ESTAR_RULE =
  "<b>Estar</b> = di mana atau bagaimana keadaannya: lokasi, perasaan, kesehatan, kondisi, dan yang sedang dilakukan (estoy estudiando).";
const VOSOTROS_NOTE =
  "<b>Spanyol dan Amerika Latin:</b> <i>vosotros</i> hanya dipakai di Spanyol. Di Amerika Latin, “kalian” selalu <i>ustedes</i>: ustedes hablan.";
const REGULAR_RULE =
  "Buang <b>-ar</b>, <b>-er</b> atau <b>-ir</b>, lalu tambahkan akhiran sesuai subjeknya. Bagian tebal adalah akhirannya." +
  conjugationTable("hablar", "comer", "vivir") +
  "Akhiran -er dan -ir sama, kecuali pada nosotros (com<b>emos</b>, viv<b>imos</b>) dan vosotros (com<b>éis</b>, viv<b>ís</b>).<br>" +
  VOSOTROS_NOTE;
const INFINITIVE_INTRO =
  "Semua kata kerja di sini beraturan. Balik kartunya untuk melihat tabel konjugasinya. Polanya sama dengan ini:";
const SER_ESTAR_RULE =
  SER_RULE +
  "<br>" +
  ESTAR_RULE +
  "<br>Tidak selalu soal “permanen atau sementara”: Madrid <b>está</b> en España, padahal letaknya tetap.<br><b>Hay</b> = “ada” untuk sesuatu yang baru disebut: Hay un bar aquí. Bandingkan: El bar está aquí.";

// Kunci: id kategori
export const LESSONS = {
  "verbs-all": REGULAR_RULE,
  pronouns:
    "Subjek sering dihilangkan karena akhiran kata kerjanya sudah jelas: <i>Hablo español</i> = saya berbicara bahasa Spanyol.<br><i>Usted</i> memakai bentuk él / ella, dan <i>ustedes</i> memakai bentuk ellos / ellas.<br>" +
    VOSOTROS_NOTE,
  "infinitive-ar": INFINITIVE_INTRO + conjugationTable("hablar"),
  "infinitive-er": INFINITIVE_INTRO + conjugationTable("comer"),
  "infinitive-ir": INFINITIVE_INTRO + conjugationTable("vivir"),
  regular: REGULAR_RULE,
  sentences:
    "Cari subjeknya dulu, lalu pilih akhirannya. La tienda = ella, mis padres = ellos, Ana = ella.<br>" + REGULAR_RULE,
  "ir-tener":
    "<b>Ir</b> dan <b>tener</b> tidak beraturan, jadi perlu dihafal." +
    conjugationTable("ir", "tener") +
    "<b>Voy a</b> + infinitif = akan: Voy a comer = saya akan makan.<br><b>Tener</b> juga dipakai untuk umur dan rasa: Tengo 30 años (umur saya 30 tahun), tengo hambre (saya lapar), tengo sed (saya haus).",
  "querer-poder":
    "Vokal di akar kata berubah, <b>kecuali</b> pada nosotros dan vosotros: querer e → ie, poder o → ue." +
    conjugationTable("querer", "poder") +
    "Setelah querer dan poder, pakai infinitif: Quiero pagar, ¿puedo entrar?<br>Untuk memesan dengan sopan: Quería un café.",
  "irregular-yo":
    "Yang istimewa di sini adalah bentuk <b>yo</b>." +
    conjugationTable("hacer", "salir", "poner") +
    conjugationTable("venir", "decir", "traer") +
    conjugationTable("dar", "ver") +
    conjugationTable("saber", "conocer") +
    "Venir dan decir juga berubah vokalnya: vienes, dices.<br><b>Saber</b> = tahu fakta atau bisa melakukan: Sé cocinar. <b>Conocer</b> = kenal orang atau tempat: Conozco Madrid.",
  reflexive:
    "Kata kerja refleksif memakai <b>me, te, se, nos, os, se</b> di depan kata kerja yang dikonjugasikan." +
    conjugationTable("levantarse") +
    "Sebagian juga berubah vokalnya:" +
    conjugationTable("despertarse", "acostarse", "vestirse"),
  "ser-estar-all": SER_ESTAR_RULE,
  "ser-estar-mixed": SER_ESTAR_RULE,
  "ser-forms": SER_RULE + conjugationTable("ser"),
  "estar-forms": ESTAR_RULE + conjugationTable("estar"),
  "ser-usage":
    SER_RULE + "<br><b>Pengecualian penting:</b> tempat acara berlangsung memakai ser. La fiesta es en mi casa.",
  "estar-usage":
    ESTAR_RULE + "<br>Bentuk “sedang”: estar + hablando (-ar → -ando), comiendo, viviendo (-er / -ir → -iendo).",
  "meaning-change":
    "Beberapa kata sifat berubah artinya:" +
    '<div class="table-scroll"><table><tr><th></th><th>con ser</th><th>con estar</th></tr>' +
    [
      ["aburrido", "membosankan", "merasa bosan"],
      ["listo", "pintar", "siap"],
      ["malo", "buruk, jahat", "sakit"],
      ["rico", "kaya", "enak"],
      ["verde", "hijau", "belum matang"],
    ]
      .map((r) => "<tr><td>" + r.join("</td><td>") + "</td></tr>")
      .join("") +
    "</table></div>Estar malo = sakit terutama dipakai di Spanyol.",
};
