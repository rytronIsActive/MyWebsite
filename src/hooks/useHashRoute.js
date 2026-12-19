import { useCallback, useEffect, useState } from 'react';

/*
 * Routes, kept in the URL hash so links can be shared and the
 * browser back button works on any static host:
 *   #/                 intro
 *   #/explore?q=java   menu / search
 *   #/work/2           story: section "work", card 2 (1-based)
 */
export function parseHash(hash) {
  const raw = (hash || '').replace(/^#\/?/, '');
  const [path, queryString = ''] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  const query = new URLSearchParams(queryString);

  if (parts.length === 0) return { view: 'intro' };
  if (parts[0] === 'explore') return { view: 'hub', q: query.get('q') ?? '' };
  const card = Number.parseInt(parts[1] ?? '1', 10);
  return { view: 'story', sectionId: parts[0], card: Number.isFinite(card) ? Math.max(card, 1) : 1 };
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((hash, { replace = false } = {}) => {
    const target = hash.startsWith('#') ? hash : `#${hash}`;
    if (replace) {
      window.history.replaceState(null, '', target);
      setRoute(parseHash(target));
    } else if (window.location.hash === target) {
      setRoute(parseHash(target));
    } else {
      window.location.hash = target;
    }
  }, []);

  return [route, navigate];
}
