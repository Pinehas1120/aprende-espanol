import { formatDay } from "../../../utils/dates.js";
import { getStudyDays } from "../utils/quizStats.js";

const MAX_DAYS = 7;

export function StudyDays({ record }) {
  const days = getStudyDays(record);
  if (!days.length) return null;
  return (
    <section className="panel">
      <div className="section-heading">
        <h2>Hari belajar</h2>
        <span className="position">{days.length} hari</span>
      </div>
      <ul className="history-list">
        {days.slice(0, MAX_DAYS).map(({ dayKey, known, answered, accuracy }) => (
          <li key={dayKey}>
            <strong>{formatDay(dayKey)}</strong>
            <span>{answered ? `${answered} soal, ${accuracy}% benar` : "Hanya flashcard"}</span>
            <span className="history-value">{known} hafal</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
