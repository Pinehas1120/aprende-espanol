import { PageHeader } from "../components/PageHeader.jsx";
import { Quiz } from "../features/quiz/index.js";
import { TopicPicker } from "./TopicPicker.jsx";

export function QuizPage({ session }) {
  return (
    <>
      <PageHeader title="Kuis" description="Pilih satu dari empat jawaban. Soalnya diacak setiap kali." isCompact />
      <TopicPicker session={session} />
      <Quiz
        key={session.visitKey}
        topicId={session.topicId}
        initialCards={session.quizCards}
        isKnown={session.isKnown}
        onAnswer={session.recordAnswer}
        onFinish={session.recordQuiz}
        onOpenFlashcards={() => session.openView("flashcard")}
      />
    </>
  );
}
