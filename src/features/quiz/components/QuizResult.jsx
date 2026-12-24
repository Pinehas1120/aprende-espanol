import { ReviewItem } from "./ReviewItem.jsx";

const GOOD_SCORE = 70;

function getMessage(percentage) {
  if (percentage === 100) return "Sempurna!";
  return percentage >= GOOD_SCORE ? "Bagus, lanjutkan!" : "Masih perlu latihan, ulangi yang salah.";
}

export function QuizResult({ quiz, onOpenFlashcards }) {
  const { results } = quiz;
  const correctCount = results.filter((result) => result.isCorrect).length;
  const wrongCount = results.length - correctCount;
  const percentage = Math.round((correctCount / results.length) * 100);

  return (
    <>
      <h2>Hasil kuis</h2>
      <div className="big-score">
        {correctCount} / {results.length}
      </div>
      <div className="footnote">
        {percentage}% benar. {getMessage(percentage)}
      </div>
      <div className="button-row result-actions">
        <button type="button" className="active" onClick={quiz.close}>
          Pilih materi lagi
        </button>
        <button type="button" onClick={quiz.restart}>
          Ulangi kuis
        </button>
        {wrongCount > 0 && (
          <button type="button" onClick={quiz.retryWrong}>
            Ulangi yang salah ({wrongCount})
          </button>
        )}
        <button type="button" onClick={onOpenFlashcards}>
          Ke flashcard
        </button>
      </div>
      <h2>Review jawaban</h2>
      <ul className="review-list">
        {results.map((result) => (
          <ReviewItem key={result.card.id} result={result} />
        ))}
      </ul>
    </>
  );
}
