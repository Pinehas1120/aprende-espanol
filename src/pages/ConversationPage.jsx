import { PageHeader } from "../components/PageHeader.jsx";
import { Conversation } from "../features/conversation/index.js";
import { TopicPicker } from "./TopicPicker.jsx";

export function ConversationPage({ session }) {
  return (
    <>
      <PageHeader title="Conversación" description="Latihan percakapan dengan Claude sebagai lawan bicara." isCompact />
      <TopicPicker session={session} />
      <Conversation key={session.visitKey} topicId={session.topicId} />
    </>
  );
}
