import { ProgressRing } from "../../../components/ProgressRing.jsx";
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
      <div className="result-summary">
        <ProgressRing value={percentage}>
          <span className="big-score">
            {correctCount} / {results.length}
          </span>
        </ProgressRing>
        <div>
          <h2>Hasil kuis</h2>
          <p>
            {percentage}% benar. {getMessage(percentage)}
          </p>
          <div className="button-row">
            {wrongCount > 0 && (
              <button type="button" className="button primary" onClick={quiz.retryWrong}>
                Ulangi yang salah ({wrongCount})
              </button>
            )}
            <button type="button" className={wrongCount ? "button" : "button primary"} onClick={quiz.close}>
              Pilih materi lagi
            </button>
            <button type="button" className="button" onClick={quiz.restart}>
              Ulangi kuis
            </button>
            <button type="button" className="button" onClick={onOpenFlashcards}>
              Ke flashcard
            </button>
          </div>
        </div>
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
