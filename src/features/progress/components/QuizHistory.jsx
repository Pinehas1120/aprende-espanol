import { formatDay, toDayKey } from "../../../utils/dates.js";
import { getTopic } from "../../vocabulary/index.js";

const MAX_QUIZZES = 7;

export function QuizHistory({ record }) {
  if (!record.quizzes.length) return null;
  return (
    <section className="panel">
      <h2>Kuis terakhir</h2>
      <ul className="history-list">
        {record.quizzes.slice(0, MAX_QUIZZES).map(({ finishedAt, topicId, correct, total }) => (
          <li key={finishedAt}>
            <strong>{getTopic(topicId)?.name ?? "Campuran"}</strong>
            <span>{formatDay(toDayKey(new Date(finishedAt)))}</span>
            <span className="history-value">
              {correct} / {total} ({Math.round((correct / total) * 100)}%)
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
