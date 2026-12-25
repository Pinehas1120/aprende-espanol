// Data sumber untuk topik Verbos. Kartunya dirakit di ../verbCards.js.
// `person` adalah indeks orang: 0 yo, 1 tú, 2 él/ella/usted, 3 nosotros, 4 vosotros, 5 ellos/ustedes.

export const PRONOUNS = [
  {
    spanish: "yo",
    indonesian: "saya",
    image: "🙋",
    note: "Sering dihilangkan, karena akhiran kata kerja sudah menunjukkan subjeknya",
  },
  {
    spanish: "tú",
    indonesian: "kamu (akrab, satu orang)",
    image: "🫵",
    note: "Pakai aksen. “tu” tanpa aksen = milikmu",
  },
  {
    spanish: "él / ella",
    indonesian: "dia (laki-laki / perempuan)",
    image: "🧑",
    note: "“él” pakai aksen. “el” tanpa aksen = kata sandang",
  },
  {
    spanish: "usted",
    indonesian: "Anda (sopan, satu orang)",
    image: "🤵",
    note: "Kata kerjanya sama dengan él / ella",
  },
  {
    spanish: "nosotros / nosotras",
    indonesian: "kami / kita",
    image: "👥",
    note: "nosotras: semua anggotanya perempuan",
  },
  {
    spanish: "vosotros / vosotras",
    indonesian: "kalian (akrab)",
    image: "👋",
    note: "Dipakai di Spanyol. Di Amerika Latin: ustedes",
  },
  { spanish: "ellos / ellas", indonesian: "mereka", image: "👨‍👩‍👧", note: "ellas: semua anggotanya perempuan" },
  {
    spanish: "ustedes",
    indonesian: "Anda sekalian (sopan, di Spanyol)",
    image: "👔",
    note: "Kata kerjanya sama dengan ellos / ellas",
  },
];

export const INFINITIVES = {
  "infinitive-ar": [
    { spanish: "hablar", indonesian: "berbicara", image: "🗣️" },
    { spanish: "comprar", indonesian: "membeli", image: "🛍️" },
    { spanish: "escuchar", indonesian: "mendengarkan", image: "🎧" },
    { spanish: "viajar", indonesian: "bepergian, melakukan perjalanan", image: "✈️" },
    { spanish: "bailar", indonesian: "menari, berdansa", image: "💃" },
    { spanish: "buscar", indonesian: "mencari", image: "🔍", note: "Tanpa kata depan untuk benda: busco un hotel" },
    { spanish: "pagar", indonesian: "membayar", image: "💳" },
    { spanish: "necesitar", indonesian: "membutuhkan", image: "🆘" },
    { spanish: "mirar", indonesian: "melihat, memandang", image: "👀", alsoAccepted: ["ver"] },
    {
      spanish: "esperar",
      indonesian: "menunggu, berharap",
      image: "⏳",
      note: "Artinya tergantung konteks: espero el autobús = saya menunggu bus",
    },
  ],
  "infinitive-er": [
    { spanish: "comer", indonesian: "makan", image: "🍽️", note: "Di Spanyol juga berarti makan siang" },
    {
      spanish: "beber",
      indonesian: "minum",
      image: "🥤",
      note: "Di Amerika Latin lebih umum “tomar”",
      alsoAccepted: ["tomar"],
    },
    { spanish: "leer", indonesian: "membaca", image: "📖" },
    {
      spanish: "aprender",
      indonesian: "mempelajari, belajar",
      image: "🧠",
      note: "aprender = sampai menguasai; estudiar = kegiatan belajar",
    },
    { spanish: "comprender", indonesian: "memahami, mengerti", image: "💡", alsoAccepted: ["entender"] },
    { spanish: "vender", indonesian: "menjual", image: "🏷️" },
    { spanish: "creer", indonesian: "percaya, mengira", image: "🤔", note: "Creo que sí = saya rasa iya" },
    {
      spanish: "deber",
      indonesian: "harus, berutang",
      image: "❗",
      note: "deber + infinitif: debo estudiar = saya harus belajar",
    },
  ],
  "infinitive-ir": [
    { spanish: "vivir", indonesian: "tinggal, hidup", image: "🏡" },
    { spanish: "escribir", indonesian: "menulis", image: "✍️" },
    { spanish: "abrir", indonesian: "membuka", image: "🔓" },
    { spanish: "recibir", indonesian: "menerima", image: "📬" },
    { spanish: "subir", indonesian: "naik", image: "⬆️", note: "Juga berarti mengunggah (subir una foto)" },
    { spanish: "decidir", indonesian: "memutuskan", image: "⚖️" },
    { spanish: "compartir", indonesian: "berbagi", image: "🍕" },
    {
      spanish: "asistir",
      indonesian: "menghadiri",
      image: "🎟️",
      note: "asistir a una clase. Bukan “mengasistensi”",
      alsoAccepted: ["asistir a"],
    },
  ],
};

// Kata kerja yang keenam bentuknya dijadikan kartu
export const FULL_CONJUGATIONS = [
  { verb: "hablar", meaning: "berbicara", image: "🗣️", category: "regular" },
  { verb: "comer", meaning: "makan", image: "🍽️", category: "regular" },
  { verb: "vivir", meaning: "tinggal", image: "🏡", category: "regular" },
  { verb: "ir", meaning: "pergi", image: "🧭", category: "ir-tener" },
  { verb: "tener", meaning: "punya", image: "🤲", category: "ir-tener" },
  { verb: "querer", meaning: "ingin / mau", image: "💭", category: "querer-poder" },
  { verb: "poder", meaning: "bisa", image: "💪", category: "querer-poder" },
];

// Bentuk "yo" yang istimewa. `wrongForm` adalah ejaan salah yang sering muncul.
export const IRREGULAR_YO_FORMS = [
  { verb: "hacer", meaning: "melakukan / membuat", image: "🛠️", wrongForm: "haco" },
  { verb: "salir", meaning: "keluar", image: "🚪", wrongForm: "salo" },
  { verb: "poner", meaning: "menaruh", image: "📥", wrongForm: "pono" },
  { verb: "venir", meaning: "datang", image: "🙌", wrongForm: "veno" },
  { verb: "decir", meaning: "mengatakan", image: "💬", wrongForm: "dico" },
  { verb: "dar", meaning: "memberi", image: "🎁", wrongForm: "do" },
  { verb: "ver", meaning: "melihat, menonton", image: "👁️", wrongForm: "vo" },
  { verb: "saber", meaning: "tahu (fakta), bisa (keterampilan)", image: "🎓", wrongForm: "sabo" },
  { verb: "conocer", meaning: "kenal (orang, tempat)", image: "🤝", wrongForm: "conoco" },
  { verb: "traer", meaning: "membawa (ke sini)", image: "🎒", wrongForm: "trao" },
];

export const REFLEXIVE_FORMS = [
  ...[0, 1, 2, 3, 4, 5].map((person) => ({
    verb: "levantarse",
    person,
    meaning: "bangun (dari tempat tidur)",
    image: "🌅",
  })),
  { verb: "ducharse", person: 1, meaning: "mandi", image: "🚿" },
  { verb: "despertarse", person: 0, meaning: "bangun tidur", image: "⏰", note: "e → ie: despertarse → me despierto" },
  { verb: "acostarse", person: 0, meaning: "pergi tidur", image: "🛏️", note: "o → ue: acostarse → me acuesto" },
  { verb: "vestirse", person: 0, meaning: "berpakaian", image: "👔", note: "e → i: vestirse → me visto" },
];

export const SENTENCES = [
  { sentence: "Yo ___ música.", verb: "escuchar", person: 0, indonesian: "Saya mendengarkan musik.", image: "🎧" },
  {
    sentence: "¿Tú ___ agua o vino?",
    verb: "beber",
    person: 1,
    indonesian: "Kamu minum air atau anggur?",
    image: "🍷",
  },
  { sentence: "Ana ___ en Barcelona.", verb: "vivir", person: 2, indonesian: "Ana tinggal di Barcelona.", image: "🏙️" },
  {
    sentence: "Nosotros ___ español.",
    verb: "aprender",
    person: 3,
    indonesian: "Kami belajar bahasa Spanyol.",
    image: "🧠",
  },
  { sentence: "Vosotros ___ mucho.", verb: "viajar", person: 4, indonesian: "Kalian sering bepergian.", image: "✈️" },
  {
    sentence: "Mis padres ___ la cena.",
    verb: "pagar",
    person: 5,
    indonesian: "Orang tua saya membayar makan malamnya.",
    image: "💳",
  },
  { sentence: "Yo ___ un correo.", verb: "escribir", person: 0, indonesian: "Saya menulis sebuah email.", image: "📧" },
  {
    sentence: "¿Usted ___ ayuda?",
    verb: "necesitar",
    person: 2,
    indonesian: "Apakah Anda membutuhkan bantuan?",
    image: "🆘",
  },
  {
    sentence: "La tienda ___ a las diez.",
    verb: "abrir",
    person: 2,
    indonesian: "Tokonya buka pukul sepuluh.",
    image: "🏪",
  },
  {
    sentence: "Nosotros ___ un taxi.",
    verb: "compartir",
    person: 3,
    indonesian: "Kami berbagi satu taksi.",
    image: "🚕",
  },
  { sentence: "Vosotros ___ el menú.", verb: "leer", person: 4, indonesian: "Kalian membaca menunya.", image: "📋" },
  {
    sentence: "Ellas ___ el autobús.",
    verb: "esperar",
    person: 5,
    indonesian: "Mereka (perempuan) menunggu bus.",
    image: "🚌",
  },
];
