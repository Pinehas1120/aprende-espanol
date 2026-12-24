import { useQuiz } from "../hooks/useQuiz.js";
import { QuizQuestion } from "./QuizQuestion.jsx";
import { QuizResult } from "./QuizResult.jsx";
import { QuizSetup } from "./QuizSetup.jsx";

export function Quiz({ topicId, knownCards, onOpenFlashcards }) {
  const quiz = useQuiz({ onAnswer: knownCards.setKnown });

  return (
    <section className="quiz">
      {quiz.phase === "setup" && <QuizSetup topicId={topicId} isKnown={knownCards.isKnown} onStart={quiz.start} />}
      {quiz.phase === "question" && <QuizQuestion key={quiz.question.card.id} quiz={quiz} />}
      {quiz.phase === "result" && <QuizResult quiz={quiz} onOpenFlashcards={onOpenFlashcards} />}
    </section>
  );
}
