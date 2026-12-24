import { PageHeader } from "../components/PageHeader.jsx";
import { ChapterMosaic, getProgress } from "../features/progress/index.js";
import { CARDS, getCard, getCardsByTopic, getChapters, TOPICS } from "../features/vocabulary/index.js";

const MAX_WEAK_CARDS = 12;

function Stat({ value, label }) {
  return (
    <div className="stat">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function WeakCards({ cards, onPractice }) {
  if (!cards.length) return null;
  const hiddenCount = cards.length - MAX_WEAK_CARDS;
  return (
    <section className="panel">
      <div className="section-heading">
        <h2>Perlu diulang</h2>
        <button type="button" className="button primary" onClick={onPractice}>
          Kuis kartu ini ({cards.length})
        </button>
      </div>
      <p className="hint">Kartu yang jawaban kuis terakhirnya salah.</p>
      <ul className="weak-list">
        {cards.slice(0, MAX_WEAK_CARDS).map((card) => (
          <li key={card.id}>
            <strong lang="es">{card.spanish}</strong>
            <span>{card.indonesian}</span>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && <p className="hint">dan {hiddenCount} kartu lain</p>}
    </section>
  );
}

export function ProgressPage({ session }) {
  const { isKnown, quizStats } = session;
  const overall = getProgress(CARDS, isKnown);
  const topics = TOPICS.map((topic) => ({ topic, progress: getProgress(getCardsByTopic(topic.id), isKnown) }));
  const weakCards = quizStats.wrongIds.map(getCard);

  return (
    <>
      <PageHeader
        title="Progres"
        description="Satu ubin untuk setiap kartu. Ubin terisi saat kartunya kamu tandai hafal atau kamu jawab benar di kuis."
      />
      <p className="notice">Progres belum disimpan. Semuanya kembali ke nol saat halaman dimuat ulang.</p>
      <dl className="stat-grid">
        <Stat label="Kartu hafal" value={`${overall.known} / ${overall.total}`} />
        <Stat label="Akurasi kuis sesi ini" value={quizStats.accuracy === null ? "–" : `${quizStats.accuracy}%`} />
        <Stat label="Soal dijawab sesi ini" value={quizStats.answered} />
      </dl>
      <WeakCards cards={weakCards} onPractice={() => session.startQuiz(weakCards)} />
      <div className="mosaic-grid">
        {topics.map(({ topic, progress }) => (
          <section key={topic.id} className="panel">
            <div className="section-heading">
              <h2>{topic.name}</h2>
              <span className="position">
                {progress.known} / {progress.total}
              </span>
            </div>
            {getChapters(topic.id)
              .filter((category) => !category.includes)
              .map((category) => (
                <ChapterMosaic key={category.id} category={category} isKnown={isKnown} />
              ))}
          </section>
        ))}
      </div>
    </>
  );
}
