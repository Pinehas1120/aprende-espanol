import { classNames } from "../utils/classNames.js";
import { Icon } from "./Icon.jsx";

const STATUS = {
  correct: { icon: "check", text: "Jawaban benar" },
  wrong: { icon: "close", text: "Pilihanmu, salah" },
};

/** Tombol pilihan. `marker`: huruf di depan. `status`: "correct" atau "wrong" setelah dijawab. */
export function OptionButton({ status, marker, disabled, onClick, children }) {
  const result = STATUS[status];
  return (
    <button type="button" className={classNames("option", status)} disabled={disabled} onClick={onClick}>
      {marker && (
        <span className="option-marker" aria-hidden="true">
          {result ? <Icon name={result.icon} /> : marker}
        </span>
      )}
      <span className="option-text">{children}</span>
      {result && <span className="option-status">{result.text}</span>}
    </button>
  );
}
