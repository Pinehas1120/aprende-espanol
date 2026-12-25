/**
 * Panel lipat untuk materi. `html` harus berasal dari data aplikasi sendiri, bukan dari pengguna atau AI.
 * `children` tampil di atas materinya.
 */
export function InfoPanel({ title, html, hidden = false, onToggle, children }) {
  if (!html) return null;
  return (
    <details className="info-panel" hidden={hidden} onToggle={onToggle}>
      <summary>{title}</summary>
      <div>
        {children}
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </details>
  );
}
