import { OptionButton } from "../../../components/OptionButton.jsx";
import { getCardsByCategory, getCardsByTopic, getTopic } from "../../vocabulary/index.js";

export function QuizSetup({ topicId, isKnown, onStart }) {
  const topic = getTopic(topicId);
  const topicCards = getCardsByTopic(topicId);
  const choices = [
    { label: "Semua", cards: topicCards },
    { label: "Hanya yang belum hafal", cards: topicCards.filter((card) => !isKnown(card.id)) },
    { label: "Hanya yang sudah hafal", cards: topicCards.filter((card) => isKnown(card.id)) },
    ...topic.categories.slice(1).map(({ id, label }) => ({ label, cards: getCardsByCategory(id) })),
  ];

  return (
    <>
      <h2>Kuis {topic.name}</h2>
      {choices.map(({ label, cards }) => (
        <OptionButton key={label} disabled={!cards.length} onClick={() => onStart(cards)}>
          {label} ({cards.length})
        </OptionButton>
      ))}
      <div className="footnote">Hasil kuis memperbarui status hafal: benar → sudah hafal, salah → belum hafal.</div>
    </>
  );
}
