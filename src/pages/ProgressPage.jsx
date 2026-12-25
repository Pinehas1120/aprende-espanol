import { PageHeader } from "../components/PageHeader.jsx";
import {
  BackupPanel,
  ChapterMosaic,
  getAccuracy,
  getProgress,
  QuizHistory,
  ReviewPanel,
  StudyDays,
  WeakCards,
  WeakChapters,
} from "../features/progress/index.js";
import { CARDS, getCardsByTopic, getChapters, TOPICS } from "../features/vocabulary/index.js";

function Stat({ value, label }) {
  return (
    <div className="stat">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function SaveStatus({ isSaved }) {
  if (isSaved) {
    return (
      <p className="hint save-status">
        Progres tersimpan otomatis di browser ini. Laptop dan ponsel punya catatan sendiri-sendiri, dan menghapus data
        browser juga menghapus progresnya, jadi unduh cadangan sesekali.
      </p>
    );
  }
  return (
    <p className="notice" role="alert">
      Browser ini menolak penyimpanan, jadi progres hilang saat halaman ditutup. Izinkan penyimpanan data situs atau
      pakai browser lain.
    </p>
  );
}

export function ProgressPage({ session }) {
  const { isKnown, record, isSaved } = session;
  const overall = getProgress(CARDS, isKnown);
  const { answered, accuracy } = getAccuracy(Object.values(record.days));
  const topics = TOPICS.map((topic) => ({ topic, progress: getProgress(getCardsByTopic(topic.id), isKnown) }));

  return (
    <>
      <PageHeader
        title="Progres"
        description="Satu ubin untuk setiap kartu. Ubin terisi saat kartunya kamu tandai hafal atau kamu jawab benar di kuis."
      />
      <SaveStatus isSaved={isSaved} />
      <dl className="stat-grid">
        <Stat label="Kartu hafal" value={`${overall.known} / ${overall.total}`} />
        <Stat label="Akurasi kuis" value={accuracy === null ? "–" : `${accuracy}%`} />
        <Stat label="Soal dijawab" value={answered} />
      </dl>
      <div className="progress-panels">
        <ReviewPanel record={record} onStart={session.startQuiz} hasSchedule />
        <WeakCards record={record} onPractice={session.startQuiz} />
        <WeakChapters record={record} onStudy={session.studyCategory} />
        <StudyDays record={record} />
        <QuizHistory record={record} />
        <BackupPanel record={record} onRestore={session.restoreProgress} />
      </div>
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
