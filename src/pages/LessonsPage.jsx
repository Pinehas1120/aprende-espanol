import { Icon } from "../components/Icon.jsx";
import { PageHeader } from "../components/PageHeader.jsx";
import { ProgressBar } from "../components/ProgressBar.jsx";
import { getNextChapter, getProgress } from "../features/progress/index.js";
import { SpokenInfoPanel } from "../features/pronunciation/index.js";
import { getCardsByCategory, getChapters, getLessonHtml, getTopic } from "../features/vocabulary/index.js";
import { classNames } from "../utils/classNames.js";
import { TopicPicker } from "./TopicPicker.jsx";

function ChapterStatus({ isComplete, isNext }) {
  if (isComplete) {
    return (
      <span className="badge">
        <Icon name="check" /> Selesai
      </span>
    );
  }
  return isNext ? <span className="badge accent">Berikutnya</span> : null;
}

function ChapterCard({ number, category, isNext, session }) {
  const cards = getCardsByCategory(category.id);
  const { known, total, percent, isComplete } = getProgress(cards, session.isKnown);
  return (
    <li className={classNames("chapter", isComplete && "complete", isNext && "next")}>
      <span className="chapter-number" aria-hidden="true">
        {isComplete ? <Icon name="check" /> : number}
      </span>
      <div className="chapter-body">
        <div className="chapter-title">
          <h2>{category.label}</h2>
          <ChapterStatus isComplete={isComplete} isNext={isNext} />
        </div>
        <div className="chapter-progress">
          <ProgressBar value={percent} label={`Kartu hafal di ${category.label}`} />
          <span>
            {known}/{total} hafal
          </span>
        </div>
        <div className="button-row">
          <button
            type="button"
            className={classNames("button", isNext && "primary")}
            aria-label={`Flashcard ${category.label}`}
            onClick={() => session.studyCategory(session.topicId, category.id)}
          >
            <Icon name="cards" />
            Flashcard
          </button>
          <button
            type="button"
            className="button"
            aria-label={`Kuis ${category.label}`}
            onClick={() => session.startQuiz(cards)}
          >
            <Icon name="quiz" />
            Kuis
          </button>
        </div>
        <SpokenInfoPanel title="Baca materi" html={getLessonHtml(category.id)} />
      </div>
    </li>
  );
}

export function LessonsPage({ session }) {
  const { topicId, isKnown } = session;
  const topic = getTopic(topicId);
  const next = getNextChapter(topicId, isKnown);

  return (
    <>
      <PageHeader title="Materi" description={topic.description} isCompact />
      <TopicPicker session={session} />
      <SpokenInfoPanel key={topicId} title={`Ringkasan ${topic.name}`} html={getLessonHtml(topic.allCategoryId)} />
      <ol className="chapter-list">
        {getChapters(topicId).map((category, index) => (
          <ChapterCard
            key={category.id}
            number={index + 1}
            category={category}
            isNext={next?.category.id === category.id}
            session={session}
          />
        ))}
      </ol>
    </>
  );
}
