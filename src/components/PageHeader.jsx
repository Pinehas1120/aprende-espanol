import { classNames } from "../utils/classNames.js";

/** `isCompact`: di ponsel hanya dibacakan pembaca layar. Nama halamannya sudah ada di navigasi bawah. */
export function PageHeader({ title, description, isCompact }) {
  return (
    <header className={classNames("page-header", isCompact && "compact")}>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
