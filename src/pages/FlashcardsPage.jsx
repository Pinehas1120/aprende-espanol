import { PageHeader } from "../components/PageHeader.jsx";
import { Flashcards } from "../features/flashcards/index.js";
import { TopicPicker } from "./TopicPicker.jsx";

export function FlashcardsPage({ session }) {
  return (
    <>
      <PageHeader title="Flashcard" description="Ingat artinya dulu, baru balik kartunya." isCompact />
      <TopicPicker session={session} />
      <Flashcards topicId={session.topicId} flashcards={session.flashcards} isKnown={session.isKnown} />
    </>
  );
}
