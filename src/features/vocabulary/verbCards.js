import { conjugate, PERSONS } from "./conjugation.js";
import { SER_ESTAR_USAGE } from "./data/serEstar.js";
import {
  FULL_CONJUGATIONS,
  INFINITIVES,
  IRREGULAR_YO_FORMS,
  PRONOUNS,
  REFLEXIVE_FORMS,
  SENTENCES,
} from "./data/verbs.js";

const PERSONS_ID = ["saya", "kamu", "dia / Anda", "kami / kita", "kalian", "mereka / Anda sekalian"];
const ALL_PERSONS = PERSONS.map((_, person) => person);
const BLANK = "___";

const without = (items, excluded) => items.filter((item) => item !== excluded);

/** Kartu satu bentuk konjugasi, misalnya "yo hablo". */
function conjugationCard({ verb, person, meaning, image, category, note, requiredDistractor }) {
  const forms = conjugate(verb);
  const answer = forms[person];
  return {
    category,
    spanish: `${PERSONS[person]} ${answer}`,
    indonesian: `${PERSONS_ID[person]} ${meaning}`,
    image,
    note: note ?? `${verb}, bentuk ${PERSONS[person]}`,
    verb,
    question: {
      prompt: verb,
      subject: `${PERSONS[person]} ${BLANK}`,
      hint: meaning,
      answer,
      distractors: without(forms, answer),
      requiredDistractor,
    },
  };
}

const pronounCards = () => {
  const pronouns = PRONOUNS.map((pronoun) => pronoun.spanish);
  return PRONOUNS.map((pronoun) => ({
    ...pronoun,
    category: "pronouns",
    question: {
      prompt: pronoun.indonesian,
      answer: pronoun.spanish,
      distractors: without(pronouns, pronoun.spanish),
    },
  }));
};

const infinitiveCards = () => {
  const allInfinitives = Object.values(INFINITIVES)
    .flat()
    .map((word) => word.spanish);
  return Object.entries(INFINITIVES).flatMap(([category, words]) =>
    words.map((word) => ({
      ...word,
      category,
      verb: word.spanish,
      question: {
        showImage: true,
        prompt: word.indonesian,
        answer: word.spanish,
        distractors: without(allInfinitives, word.spanish),
      },
    })),
  );
};

const fullConjugationCards = (category) =>
  FULL_CONJUGATIONS.filter((entry) => entry.category === category).flatMap((entry) =>
    ALL_PERSONS.map((person) => conjugationCard({ ...entry, person })),
  );

const sentenceCards = () =>
  SENTENCES.map(({ sentence, verb, person, indonesian, image }) => {
    const forms = conjugate(verb);
    const answer = forms[person];
    return {
      category: "sentences",
      spanish: sentence.replace(BLANK, answer),
      indonesian,
      image,
      note: `${verb}, bentuk ${PERSONS[person]}`,
      verb,
      question: {
        showImage: true,
        prompt: sentence,
        subject: `(${verb})`,
        hint: indonesian,
        answer,
        distractors: without(forms, answer),
      },
    };
  });

const irregularYoCards = () =>
  IRREGULAR_YO_FORMS.map(({ wrongForm, ...entry }) =>
    conjugationCard({
      ...entry,
      person: 0,
      category: "irregular-yo",
      note: `${entry.verb} → ${conjugate(entry.verb)[0]}, bukan “${wrongForm}”`,
      requiredDistractor: wrongForm,
    }),
  );

const reflexiveCards = () => REFLEXIVE_FORMS.map((entry) => conjugationCard({ ...entry, category: "reflexive" }));

const serEstarFormCards = (verb, category, meaning, image) =>
  ALL_PERSONS.map((person) => conjugationCard({ verb, person, meaning, image, category }));

/** Kalimat ser/estar. Bentuk kata kerja lawannya pada orang yang sama selalu menjadi pengecoh. */
const serEstarUsageCards = () =>
  SER_ESTAR_USAGE.flatMap(({ category, verb, sentences }) => {
    const forms = conjugate(verb);
    const oppositeForms = conjugate(verb === "ser" ? "estar" : "ser");
    return sentences.map(({ sentence, person, indonesian, image, note, alsoAccepted }) => {
      const answer = forms[person];
      const opposite = oppositeForms[person];
      return {
        category,
        spanish: sentence.replace(BLANK, answer),
        indonesian,
        image,
        note,
        verb,
        alsoAccepted: alsoAccepted ? [alsoAccepted] : [],
        question: {
          showImage: true,
          prompt: sentence,
          hint: indonesian,
          answer,
          distractors: without([...without(forms, answer), ...oppositeForms], alsoAccepted),
          requiredDistractor: opposite === alsoAccepted ? undefined : opposite,
        },
      };
    });
  });

export const buildVerbCards = () => [
  ...pronounCards(),
  ...infinitiveCards(),
  ...fullConjugationCards("regular"),
  ...sentenceCards(),
  ...fullConjugationCards("ir-tener"),
  ...fullConjugationCards("querer-poder"),
  ...irregularYoCards(),
  ...reflexiveCards(),
];

export const buildSerEstarCards = () => [
  ...serEstarFormCards("ser", "ser-forms", "(adalah: identitas, sifat)", "🪪"),
  ...serEstarFormCards("estar", "estar-forms", "(berada; sedang dalam keadaan)", "📍"),
  ...serEstarUsageCards(),
];
