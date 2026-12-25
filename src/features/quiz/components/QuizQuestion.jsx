import { CardImage } from "../../../components/CardImage.jsx";
import { Icon } from "../../../components/Icon.jsx";
import { ProgressBar } from "../../../components/ProgressBar.jsx";
import { classNames } from "../../../utils/classNames.js";
import { AiActions, createAnswerRequest } from "../../ai-tutor/index.js";
import { SpeakButtons, SpeechNotice } from "../../pronunciation/index.js";
import { isNumberCard } from "../../vocabulary/index.js";
import { getAnswer } from "../utils/createQuestion.js";
import { isOpenEnded, SKIPPED_ANSWER } from "../utils/typedAnswer.js";
import { ChoiceAnswer } from "./ChoiceAnswer.jsx";
import { TypedAnswer } from "./TypedAnswer.jsx";

function getVerdict({ card, option, isCorrect }) {
  if (isCorrect) return "¡Correcto! Jawabanmu benar.";
  const answer = getAnswer(card);
  // Bila sama dengan kata di baris berikutnya, jawabannya tidak ditulis dua kali
  const correction = answer === card.spanish ? "" : ` ${answer}`;
  return `${option.isAlmost ? "Hampir! Periksa aksen atau ñ-nya." : "Belum tepat."} Jawaban benar:${correction}`;
}

function Feedback({ result }) {
  const { card, option, isCorrect } = result;
  const mayBeRight =
    !isCorrect && option.isTyped && option !== SKIPPED_ANSWER && !option.isAlmost && isOpenEnded(card);
  return (
    <div className={classNames("feedback", isCorrect ? "correct" : "wrong")}>
      <strong>
        <Icon name={isCorrect ? "check" : "close"} />
        {getVerdict(result)}
      </strong>
      <p>
        <span lang="es">{card.spanish}</span> = {card.indonesian}
      </p>
      <SpeakButtons text={card.spanish} />
      <SpeechNotice onlyFailure />
      {mayBeRight && <p className="hint">Kalimatmu mungkin juga benar. Aplikasi hanya mengenal beberapa cara menulisnya.</p>}
      {card.note && <small>{card.note}</small>}
    </div>
  );
}

export function QuizQuestion({ quiz, isTyping }) {
  const { question, questionNumber, questionCount, currentResult } = quiz;
  const { card, options } = question;
  const text = card.question;
  // Tanpa pilihan, gambar saja tidak cukup jelas, jadi artinya ikut ditampilkan
  const meaning = isTyping && !text && !isNumberCard(card) ? card.indonesian : null;
  const progress = ((questionNumber - 1) / questionCount) * 100;

  return (
    <div className="quiz-question">
      <div className="quiz-top">
        <button type="button" className="button quiet" onClick={quiz.close}>
          <Icon name="close" />
          Keluar
        </button>
        <ProgressBar value={progress} label="Kemajuan kuis" />
        <span className="position">
          {questionNumber}/{questionCount}
        </span>
      </div>
      <div className={classNames("question", !text && !meaning && "image-only")}>
        {(!text || text.showImage) && <CardImage card={card} />}
        {meaning && <div className="word">{meaning}</div>}
        {text && <div className="word">{text.prompt}</div>}
        {text?.subject && <div className="question-subject">{text.subject}</div>}
        {text?.hint && <div className="question-hint">{text.hint}</div>}
      </div>
      {isTyping ? (
        <TypedAnswer card={card} result={currentResult} onAnswer={quiz.answer} />
      ) : (
        <ChoiceAnswer options={options} result={currentResult} onAnswer={quiz.answer} />
      )}
      {/* Di ponsel, bagian ini menempel di bawah layar setelah soal dijawab */}
      <div className="answer-panel">
        <div role="status">{currentResult && <Feedback result={currentResult} />}</div>
        {currentResult && (
          <>
            <button type="button" className="button primary next-question" autoFocus onClick={quiz.next}>
              {questionNumber < questionCount ? "Lanjut" : "Lihat hasil"}
              <Icon name="next" />
            </button>
            <AiActions requests={[createAnswerRequest(currentResult)]} />
          </>
        )}
      </div>
    </div>
  );
}
