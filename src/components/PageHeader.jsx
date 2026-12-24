import { classNames } from "../utils/classNames.js";

/** `isCompact`: keterangan disembunyikan di ponsel, supaya isi halaman latihan langsung terlihat. */
export function PageHeader({ title, description, isCompact }) {
  return (
    <header className={classNames("page-header", isCompact && "compact")}>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
