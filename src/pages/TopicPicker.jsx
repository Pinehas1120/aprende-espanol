import { TopicSelector } from "../components/TopicSelector.jsx";
import { getCardsByTopic, TOPICS } from "../features/vocabulary/index.js";

const TOPIC_OPTIONS = TOPICS.map(({ id, name }) => ({ id, name, cardCount: getCardsByTopic(id).length }));

export function TopicPicker({ session }) {
  return <TopicSelector topics={TOPIC_OPTIONS} selectedId={session.topicId} onSelect={session.openTopic} />;
}
