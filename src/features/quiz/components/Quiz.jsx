import { useEffect, useRef } from "react";
import { useQuiz } from "../hooks/useQuiz.js";
import { QuizQuestion } from "./QuizQuestion.jsx";
import { QuizResult } from "./QuizResult.jsx";
import { QuizSetup } from "./QuizSetup.jsx";

export function Quiz({ topicId, initialCards, mode, onModeChange, isKnown, onAnswer, onFinish, onOpenFlashcards }) {
  const quiz = useQuiz({ initialCards, onAnswer, onFinish });
  const sectionRef = useRef(null);
  const step = `${quiz.phase}-${quiz.questionNumber}`;
  const previousStep = useRef(step);

  // Soal berikutnya dan hasil kuis selalu terlihat dari atas, juga setelah pengguna menggulir ke bawah
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    const section = sectionRef.current;
    // Kolom ketik sudah mengambil fokusnya sendiri
    if (!section.contains(document.activeElement)) section.focus({ preventScroll: true });
    if (section.getBoundingClientRect().top < 0) section.scrollIntoView();
  }, [step]);

  return (
    <section className="quiz" ref={sectionRef} tabIndex={-1}>
      {quiz.phase === "setup" && (
        <QuizSetup topicId={topicId} mode={mode} onModeChange={onModeChange} isKnown={isKnown} onStart={quiz.start} />
      )}
      {quiz.phase === "question" && <QuizQuestion key={quiz.question.card.id} quiz={quiz} isTyping={mode === "typing"} />}
      {quiz.phase === "result" && <QuizResult quiz={quiz} onOpenFlashcards={onOpenFlashcards} />}
    </section>
  );
}
