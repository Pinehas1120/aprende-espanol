import { getWeakChapters } from "../utils/quizStats.js";

const MAX_CHAPTERS = 3;

export function WeakChapters({ record, onStudy }) {
  const chapters = getWeakChapters(record).slice(0, MAX_CHAPTERS);
  if (!chapters.length) return null;
  return (
    <section className="panel">
      <h2>Bab yang masih lemah</h2>
      <p className="hint">Akurasi kuisnya paling rendah. Pelajari lagi kartunya sebelum mengulang kuis.</p>
      <ul className="history-list">
        {chapters.map(({ topic, category, answered, accuracy }) => (
          <li key={category.id}>
            <strong>
              {topic.name}: {category.label}
            </strong>
            <span>
              {accuracy}% benar dari {answered} jawaban
            </span>
            <button
              type="button"
              className="button"
              aria-label={`Pelajari ${category.label}`}
              onClick={() => onStudy(topic.id, category.id)}
            >
              Pelajari
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
