import { getWeakCards } from "../utils/quizStats.js";

const MAX_CARDS = 12;

export function WeakCards({ record, onPractice }) {
  const weakCards = getWeakCards(record);
  if (!weakCards.length) return null;
  const hiddenCount = weakCards.length - MAX_CARDS;
  return (
    <section className="panel">
      <div className="section-heading">
        <h2>Terakhir dijawab salah</h2>
        <button
          type="button"
          className="button primary"
          onClick={() => onPractice(weakCards.map(({ card }) => card))}
        >
          Kuis kartu ini ({weakCards.length})
        </button>
      </div>
      <p className="hint">Kartu yang jawaban kuis terakhirnya salah. Yang paling sering salah ada di depan.</p>
      <ul className="weak-list">
        {weakCards.slice(0, MAX_CARDS).map(({ card, wrongCount }) => (
          <li key={card.id}>
            <strong lang="es">{card.spanish}</strong>
            <span>
              {card.indonesian} · salah {wrongCount}×
            </span>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && <p className="hint">dan {hiddenCount} kartu lain</p>}
    </section>
  );
}
