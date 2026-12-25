import { Icon } from "../../../components/Icon.jsx";
import { formatDay } from "../../../utils/dates.js";
import { getDueCards, getUpcomingReviews } from "../utils/reviewQueue.js";

const SESSION_SIZE = 20;
const MAX_UPCOMING_DAYS = 5;

function getMessage(dueCount, nextReview) {
  if (dueCount > SESSION_SIZE) return `${dueCount} kartu siap diulang. Kerjakan ${SESSION_SIZE} kartu setiap kali.`;
  if (dueCount) return `${dueCount} kartu siap diulang.`;
  return `Sudah selesai. Ulangan berikutnya: ${formatDay(nextReview.dayKey)}, ${nextReview.count} kartu.`;
}

/** Kartu yang waktunya diulang hari ini. `hasSchedule` menambahkan jumlah kartu untuk hari-hari berikutnya. */
export function ReviewPanel({ record, onStart, hasSchedule = false }) {
  const now = new Date();
  const dueCards = getDueCards(record, now);
  const upcoming = getUpcomingReviews(record, now);
  if (!dueCards.length && !upcoming.length) return null;
  const sessionCards = dueCards.slice(0, SESSION_SIZE);

  return (
    <section className="panel review-panel">
      <div className="section-heading">
        <div>
          <h2>Ulangan hari ini</h2>
          <p className="hint">{getMessage(dueCards.length, upcoming[0])}</p>
        </div>
        {sessionCards.length > 0 && (
          <button type="button" className="button primary" onClick={() => onStart(sessionCards)}>
            <Icon name="repeat" />
            Mulai ulangan ({sessionCards.length})
          </button>
        )}
      </div>
      {hasSchedule && (
        <>
          <p className="hint review-rule">
            Kartu yang salah diulang hari itu juga. Setiap kali benar pada waktunya, jaraknya bertambah: 1, 3, 7, 14, 30,
            lalu 60 hari.
          </p>
          <ul className="upcoming-list">
            {upcoming.slice(0, MAX_UPCOMING_DAYS).map(({ dayKey, count }) => (
              <li key={dayKey}>
                <strong>{formatDay(dayKey)}</strong>
                <span className="history-value">{count} kartu</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
