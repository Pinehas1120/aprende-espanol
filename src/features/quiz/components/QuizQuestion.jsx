import { CardImage } from "../../../components/CardImage.jsx";
import { OptionButton } from "../../../components/OptionButton.jsx";
import { AiActions, createAnswerRequest } from "../../ai-tutor/index.js";

const IMAGE_SIZE = { withText: 56, imageOnly: 96 };

function getOptionStatus(option, result) {
  if (!result) return undefined;
  if (option.isCorrect) return "correct";
  return option === result.option ? "wrong" : undefined;
}

export function QuizQuestion({ quiz }) {
  const { question, questionNumber, questionCount, currentResult } = quiz;
  const { card, options } = question;
  const text = card.question;
  const progress = ((questionNumber - 1) / questionCount) * 100;

  return (
    <>
      <div className="nav-row">
        <button type="button" onClick={quiz.close}>
          Keluar
        </button>
        <span className="position">
          {questionNumber}/{questionCount}
        </span>
      </div>
      <div className="progress-bar">
        <i style={{ width: `${progress}%` }} />
      </div>
      <div className="question">
        {(!text || text.showImage) && (
          <CardImage card={card} size={text ? IMAGE_SIZE.withText : IMAGE_SIZE.imageOnly} />
        )}
        {text && <div className="word">{text.prompt}</div>}
        {text?.subject && <div className="question-subject">{text.subject}</div>}
        {text?.hint && <div className="question-hint">{text.hint}</div>}
      </div>
      {options.map((option) => (
        <OptionButton
          key={option.text}
          disabled={Boolean(currentResult)}
          status={getOptionStatus(option, currentResult)}
          onClick={() => quiz.answer(option)}
        >
          {option.text}
        </OptionButton>
      ))}
      {currentResult && (
        <>
          {text && (
            <div className="feedback">
              {card.spanish} = {card.indonesian}
              {card.note && <small>{card.note}</small>}
            </div>
          )}
          <button type="button" className="active next-question" autoFocus onClick={quiz.next}>
            {questionNumber < questionCount ? "Lanjut" : "Lihat hasil"}
          </button>
          <AiActions requests={[createAnswerRequest(currentResult)]} />
        </>
      )}
    </>
  );
}
