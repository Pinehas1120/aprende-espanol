import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Halaman aktif menurut hash alamat, supaya tombol Kembali di browser dan ponsel berfungsi.
 * `visit` naik setiap kali halaman dibuka, juga saat menu halaman yang sama ditekan lagi.
 */
export function useHashView(viewIds, { onEnter }) {
  const readView = () => {
    const id = window.location.hash.slice(1);
    return viewIds.includes(id) ? id : viewIds[0];
  };
  const [state, setState] = useState(() => ({ viewId: readView(), visit: 0 }));
  const latest = useRef({});

  const enter = () => {
    const viewId = readView();
    setState((previous) => ({ viewId, visit: previous.visit + 1 }));
    onEnter(viewId);
  };

  useEffect(() => {
    latest.current.enter = enter;
  });

  useEffect(() => {
    const handleHashChange = () => latest.current.enter();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = useCallback((viewId) => {
    if (window.location.hash === `#${viewId}`) latest.current.enter();
    else window.location.hash = viewId;
  }, []);

  return { ...state, navigate };
}
