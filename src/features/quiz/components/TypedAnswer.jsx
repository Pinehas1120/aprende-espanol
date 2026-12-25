import { useId, useRef, useState } from "react";
import { classNames } from "../../../utils/classNames.js";
import { getTypingInstruction, gradeTypedAnswer, SKIPPED_ANSWER } from "../utils/typedAnswer.js";

const SPECIAL_LETTERS = ["á", "é", "í", "ó", "ú", "ñ"];
const MAX_LENGTH = 80;

export function TypedAnswer({ card, result, onAnswer }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);
  const inputId = useId();

  const insertLetter = (letter) => {
    const input = inputRef.current;
    if (input.value.length >= MAX_LENGTH) return;
    input.setRangeText(letter, input.selectionStart, input.selectionEnd, "end");
    setText(input.value);
    input.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!result && text.trim()) onAnswer(gradeTypedAnswer(card, text));
  };

  return (
    <form className="typed-answer" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor={inputId}>
        {getTypingInstruction(card)}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        className={classNames("typed-input", result && (result.isCorrect ? "correct" : "wrong"))}
        type="text"
        lang="es"
        value={text}
        maxLength={MAX_LENGTH}
        readOnly={Boolean(result)}
        autoFocus
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
        onChange={(event) => setText(event.target.value)}
      />
      {!result && (
        <>
          <div className="letter-row" role="group" aria-label="Huruf Spanyol">
            {SPECIAL_LETTERS.map((letter) => (
              <button
                key={letter}
                type="button"
                className="button"
                lang="es"
                // Fokus tetap di kolom, supaya papan ketik ponsel tidak menutup
                onPointerDown={(event) => event.preventDefault()}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => insertLetter(letter)}
              >
                {letter}
              </button>
            ))}
          </div>
          <div className="typed-actions">
            <button type="button" className="button" onClick={() => onAnswer(SKIPPED_ANSWER)}>
              Belum tahu
            </button>
            <button type="submit" className="button primary" disabled={!text.trim()}>
              Periksa
            </button>
          </div>
        </>
      )}
    </form>
  );
}
