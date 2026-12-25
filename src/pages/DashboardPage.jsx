import { Icon } from "../components/Icon.jsx";
import { ProgressBar } from "../components/ProgressBar.jsx";
import { ProgressRing } from "../components/ProgressRing.jsx";
import { getAccuracy, getNextChapter, getProgress, ReviewPanel } from "../features/progress/index.js";
import { CARDS, getCardsByCategory, getCardsByTopic, TOPICS } from "../features/vocabulary/index.js";
import { getSpanishGreeting } from "../utils/greeting.js";

const PRACTICE = [
  { viewId: "flashcard", icon: "cards", title: "Flashcard", text: "Balik kartu dan tandai yang sudah hafal." },
  { viewId: "kuis", icon: "quiz", title: "Kuis", text: "Pilihan ganda. Hasilnya memperbarui status hafal." },
  { viewId: "conversacion", icon: "chat", title: "Conversación", text: "Ngobrol dengan Claude dalam situasi nyata." },
];

function NextLesson({ session, hasStarted }) {
  const next = getNextChapter(session.topicId, session.isKnown);
  if (!next) {
    return (
      <>
        <h2>Semua kartu sudah hafal. ¡Enhorabuena!</h2>
        <button type="button" className="button accent" onClick={() => session.openView("kuis")}>
          Uji lagi lewat kuis
        </button>
      </>
    );
  }
  const { topic, category } = next;
  const cards = getCardsByCategory(category.id);
  const { known, total } = getProgress(cards, session.isKnown);
  return (
    <>
      <p className="hero-label">{hasStarted ? "Lanjutkan belajar" : "Mulai dari sini"}</p>
      <h2>
        {topic.name}: {category.label}
      </h2>
      <p>
        {known} dari {total} kartu hafal
      </p>
      <div className="button-row">
        <button type="button" className="button accent" onClick={() => session.studyCategory(topic.id, category.id)}>
          <Icon name="cards" />
          Buka flashcard
        </button>
        <button type="button" className="button on-dark" onClick={() => session.startQuiz(cards)}>
          Mulai kuis
        </button>
      </div>
    </>
  );
}

function TopicCard({ topic, isKnown, onOpen }) {
  const { known, total, percent, isComplete } = getProgress(getCardsByTopic(topic.id), isKnown);
  return (
    <button type="button" className="topic-card" onClick={onOpen}>
      <span className="symbol-tile" aria-hidden="true">
        {topic.symbol}
      </span>
      <span className="topic-card-text">
        <strong>{topic.name}</strong>
        <span>{topic.description}</span>
      </span>
      <span className="topic-card-progress">
        <span>
          {known}/{total} hafal{isComplete && " · Selesai"}
        </span>
        <ProgressBar value={percent} label={`Kartu hafal di ${topic.name}`} />
      </span>
    </button>
  );
}

export function DashboardPage({ session }) {
  const { isKnown, record } = session;
  const overall = getProgress(CARDS, isKnown);
  const { answered, accuracy } = getAccuracy(Object.values(record.days));
  const hasStarted = overall.known > 0 || answered > 0;

  return (
    <div className="dashboard">
      <section className="hero">
        <div className="hero-text">
          <h1 lang="es">{getSpanishGreeting(new Date().getHours())}</h1>
          <NextLesson session={session} hasStarted={hasStarted} />
        </div>
        <div className="hero-progress">
          <ProgressRing value={overall.percent}>
            <strong>{overall.known}</strong>
            <span>dari {overall.total} kartu hafal</span>
          </ProgressRing>
          {answered > 0 && <p>Akurasi kuis: {accuracy}%</p>}
        </div>
      </section>

      <ReviewPanel record={record} onStart={session.startQuiz} />

      <section>
        <div className="section-heading">
          <h2>Topik belajar</h2>
          <span className="badge">Tingkat A1</span>
        </div>
        <div className="topic-grid">
          {TOPICS.map((topic) => (
            <TopicCard key={topic.id} topic={topic} isKnown={isKnown} onOpen={() => session.openLessons(topic.id)} />
          ))}
        </div>
      </section>

      <section>
        <h2>Latihan</h2>
        <div className="practice-grid">
          {PRACTICE.map(({ viewId, icon, title, text }) => (
            <button key={viewId} type="button" className="practice-card" onClick={() => session.openView(viewId)}>
              <Icon name={icon} />
              <span>
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
