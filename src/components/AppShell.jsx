import { useEffect, useRef } from "react";
import { Icon } from "./Icon.jsx";
import { ProgressBar } from "./ProgressBar.jsx";

const LOGO_URL = `${import.meta.env.BASE_URL}favicon.svg`;

function Brand() {
  return (
    <span className="brand">
      <img src={LOGO_URL} alt="" width="40" height="40" />
      <span className="brand-text">
        <strong>La Rutina</strong>
        <small>Aprende español</small>
      </span>
    </span>
  );
}

/**
 * Kerangka aplikasi. Satu navigasi yang sama tampil sebagai bilah bawah di ponsel,
 * kolom ikon di tablet, dan sidebar di laptop.
 * `groups`: [{ label, items: [{ id, label, icon, isSecondary }] }], `progress`: { known, total, percent }
 */
export function AppShell({ groups, currentId, visit, progress, onNavigate, children }) {
  const mainRef = useRef(null);
  const isFirstVisit = useRef(true);

  // Halaman baru mulai dari atas, dan pembaca layar langsung membaca isinya
  useEffect(() => {
    if (isFirstVisit.current) {
      isFirstVisit.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [currentId, visit]);

  const linkTo = (id) => ({
    href: `#${id}`,
    "aria-current": id === currentId ? "page" : undefined,
    onClick: (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      onNavigate(id);
    },
  });

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#isi"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Lompat ke isi
      </a>
      <header className="app-bar">
        <Brand />
        <a
          className="known-pill"
          {...linkTo("progres")}
          aria-label={`Progres: ${progress.known} dari ${progress.total} kartu hafal`}
        >
          <Icon name="chart" />
          {progress.known}/{progress.total}
        </a>
      </header>
      <nav className="app-nav" aria-label="Menu utama">
        <div className="app-nav-brand">
          <Brand />
        </div>
        {groups.map(({ label, items }) => (
          <div key={label} className="nav-group">
            <span className="nav-group-label">{label}</span>
            {items.map(({ id, label: itemLabel, icon, isSecondary }) => (
              <a key={id} className="nav-link" data-secondary={isSecondary || undefined} {...linkTo(id)}>
                <Icon name={icon} />
                <span>{itemLabel}</span>
              </a>
            ))}
          </div>
        ))}
        <div className="nav-progress">
          <strong>{progress.known} kartu hafal</strong>
          <ProgressBar value={progress.percent} label="Kartu hafal dari semua topik" />
          <small>dari {progress.total} kartu</small>
        </div>
      </nav>
      <main id="isi" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
