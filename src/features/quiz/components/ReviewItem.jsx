import { getAnswer } from "../utils/createQuestion.js";

function ReviewLine({ label, children }) {
  return (
    <div className="review-line">
      <b>{label}: </b>
      {children}
    </div>
  );
}

export function ReviewItem({ result }) {
  const { card, option, isCorrect } = result;
  const text = card.question;
  const answer = getAnswer(card);
  const title = text ? [text.prompt, text.subject].filter(Boolean).join(" · ") : card.image;

  return (
    <li className={isCorrect ? "correct" : "wrong"}>
      <div className="review-header">
        <span className="review-question">{title}</span>
        <span className="review-status">{isCorrect ? "✓ Benar" : "✗ Salah"}</span>
      </div>
      <ReviewLine label="Jawabanmu">{option.text}</ReviewLine>
      <ReviewLine label="Jawaban benar">{answer}</ReviewLine>
      {answer !== card.spanish && <ReviewLine label="Lengkapnya">{card.spanish}</ReviewLine>}
      <ReviewLine label="Arti">{card.indonesian}</ReviewLine>
      {text && card.note && <ReviewLine label="Catatan">{card.note}</ReviewLine>}
    </li>
  );
}
