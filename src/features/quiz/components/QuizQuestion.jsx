import { CardImage } from "../../../components/CardImage.jsx";
import { Icon } from "../../../components/Icon.jsx";
import { OptionButton } from "../../../components/OptionButton.jsx";
import { ProgressBar } from "../../../components/ProgressBar.jsx";
import { classNames } from "../../../utils/classNames.js";
import { AiActions, createAnswerRequest } from "../../ai-tutor/index.js";
import { SpeakButtons, SpeechNotice } from "../../pronunciation/index.js";
import { getAnswer } from "../utils/createQuestion.js";

const MARKERS = ["A", "B", "C", "D"];

function getOptionStatus(option, result) {
  if (!result) return undefined;
  if (option.isCorrect) return "correct";
  return option === result.option ? "wrong" : undefined;
}

function Feedback({ result }) {
  const { card, isCorrect } = result;
  return (
    <div className={classNames("feedback", isCorrect ? "correct" : "wrong")}>
      <strong>
        <Icon name={isCorrect ? "check" : "close"} />
        {isCorrect ? "¡Correcto! Jawabanmu benar." : `Belum tepat. Jawaban benar: ${getAnswer(card)}`}
      </strong>
      <p>
        <span lang="es">{card.spanish}</span> = {card.indonesian}
      </p>
      <SpeakButtons text={card.spanish} />
      <SpeechNotice onlyFailure />
      {card.note && <small>{card.note}</small>}
    </div>
  );
}

export function QuizQuestion({ quiz }) {
  const { question, questionNumber, questionCount, currentResult } = quiz;
  const { card, options } = question;
  const text = card.question;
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
      <div className={classNames("question", !text && "image-only")}>
        {(!text || text.showImage) && <CardImage card={card} />}
        {text && <div className="word">{text.prompt}</div>}
        {text?.subject && <div className="question-subject">{text.subject}</div>}
        {text?.hint && <div className="question-hint">{text.hint}</div>}
      </div>
      <div className="options" lang="es">
        {options.map((option, index) => (
          <OptionButton
            key={option.text}
            marker={MARKERS[index]}
            disabled={Boolean(currentResult)}
            status={getOptionStatus(option, currentResult)}
            onClick={() => quiz.answer(option)}
          >
            {option.text}
          </OptionButton>
        ))}
      </div>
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
  );
}
