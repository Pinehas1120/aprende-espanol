import { getCardsByCategory, getCardsByTopic, getChapters, getTopic } from "../../vocabulary/index.js";

function ChoiceGroup({ title, choices, onStart }) {
  return (
    <>
      <h3>{title}</h3>
      <div className="choice-grid">
        {choices.map(({ label, cards }) => (
          <button key={label} type="button" className="choice" disabled={!cards.length} onClick={() => onStart(cards)}>
            <span>{label}</span>
            <small>{cards.length} soal</small>
          </button>
        ))}
      </div>
    </>
  );
}

export function QuizSetup({ topicId, isKnown, onStart }) {
  const topicCards = getCardsByTopic(topicId);
  const byStatus = [
    { label: "Semua", cards: topicCards },
    { label: "Hanya yang belum hafal", cards: topicCards.filter((card) => !isKnown(card.id)) },
    { label: "Hanya yang sudah hafal", cards: topicCards.filter((card) => isKnown(card.id)) },
  ];
  const byChapter = getChapters(topicId).map(({ id, label }) => ({ label, cards: getCardsByCategory(id) }));

  return (
    <div className="quiz-setup">
      <h2>Kuis {getTopic(topicId).name}</h2>
      <ChoiceGroup title="Seluruh topik" choices={byStatus} onStart={onStart} />
      <ChoiceGroup title="Per bab" choices={byChapter} onStart={onStart} />
      <p className="hint">Hasil kuis memperbarui status hafal: benar → sudah hafal, salah → belum hafal.</p>
    </div>
  );
}
