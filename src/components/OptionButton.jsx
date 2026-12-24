import { classNames } from "../utils/classNames.js";

/** Tombol pilihan selebar wadah. `status`: "correct" atau "wrong" setelah dijawab. */
export function OptionButton({ status, disabled, onClick, children }) {
  return (
    <button type="button" className={classNames("option", status)} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
