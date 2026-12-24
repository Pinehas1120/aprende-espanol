/** Panel lipat untuk materi. `html` harus berasal dari data aplikasi sendiri, bukan dari pengguna atau AI. */
export function InfoPanel({ title, html, hidden = false }) {
  if (!html) return null;
  return (
    <details className="info-panel" hidden={hidden}>
      <summary>{title}</summary>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </details>
  );
}
