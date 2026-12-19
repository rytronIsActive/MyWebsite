import { useCallback, useEffect, useMemo, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { sections } from './data/resume.js';
import { cardTheme, themes } from './themes.js';
import { useHashRoute } from './hooks/useHashRoute.js';
import { Intro } from './components/Intro.jsx';
import { Hub } from './components/Hub.jsx';
import { Story } from './components/Story.jsx';

// Index of each card across the whole story, used to pick the slide direction.
const offsets = sections.reduce((acc, section, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + sections[i - 1].cards.length);
  return acc;
}, []);

function storyHash(s, c) {
  return `/${sections[s].id}${c > 0 ? `/${c + 1}` : ''}`;
}

export default function App() {
  const [route, navigate] = useHashRoute();

  const position = useMemo(() => {
    if (route.view !== 'story') return null;
    const s = sections.findIndex((x) => x.id === route.sectionId);
    if (s < 0) return null;
    return { s, c: Math.min(route.card - 1, sections[s].cards.length - 1) };
  }, [route]);

  // Unknown section in the URL: fall back to the menu.
  useEffect(() => {
    if (route.view === 'story' && !position) navigate('/explore', { replace: true });
  }, [route, position, navigate]);

  const globalIndex = position ? offsets[position.s] + position.c : null;
  const lastIndex = useRef(globalIndex);
  const direction = globalIndex !== null && lastIndex.current !== null && globalIndex < lastIndex.current ? -1 : 1;
  useEffect(() => {
    lastIndex.current = globalIndex;
  }, [globalIndex]);

  const goTo = useCallback(
    (s, c) => {
      // Moving within a section replaces the history entry, so the browser's
      // back button leaves the section instead of stepping through every card.
      const sameSection = position && position.s === s;
      navigate(storyHash(s, c), { replace: Boolean(sameSection) });
    },
    [navigate, position],
  );
  const goHome = useCallback(() => navigate('/explore'), [navigate]);
  const searchTag = useCallback((tag) => navigate(`/explore?q=${encodeURIComponent(tag)}`), [navigate]);
  const onQueryChange = useCallback(
    (q) => navigate(`/explore${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`, { replace: true }),
    [navigate],
  );

  // Keep the tab title and the mobile browser bar in step with the page.
  const card = position ? sections[position.s].cards[position.c] : null;
  useEffect(() => {
    const name = 'Ryan Kwok';
    document.title = card ? `${card.title} · ${name}` : route.view === 'hub' ? `Explore · ${name}` : `${name} · Software developer`;
    const color = themes[position ? cardTheme(sections[position.s], position.c) : 'ink'].bg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
  }, [card, position, route.view]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.view]);

  let screen;
  if (route.view === 'intro') {
    screen = <Intro onDone={() => navigate('/explore')} />;
  } else if (route.view === 'story' && position) {
    screen = <Story position={position} direction={direction} goTo={goTo} goHome={goHome} searchTag={searchTag} />;
  } else {
    screen = (
      <Hub
        initialQuery={route.view === 'hub' ? route.q : ''}
        goTo={goTo}
        replayIntro={() => navigate('/')}
        onQueryChange={onQueryChange}
      />
    );
  }

  return <MotionConfig reducedMotion="user">{screen}</MotionConfig>;
}
