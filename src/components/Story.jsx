import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { sections } from '../data/resume.js';
import { cardTheme, themeVars } from '../themes.js';
import { useCoarsePointer } from '../hooks/useCoarsePointer.js';
import { CardBody } from './cards.jsx';
import { Timeline } from './Motifs.jsx';
import { ArrowLeft, ArrowRight, HomeIcon } from './Icons.jsx';
import { cardVariants } from './variants.js';

const SWIPE_PX = 50;
const TAP_PX = 10;
const GUTTER = Array.from({ length: 80 }, (_, i) => i + 1);

function isInteractive(target) {
  return Boolean(target.closest('a, button, input, textarea, select, video, [role="button"]'));
}

/*
 * One section shown as a run of full-screen cards, like a story:
 * progress segments on top, section title and Home button below them,
 * Back / Next at the bottom. Arrow keys, swipes and (on touch screens)
 * tapping the left or right side of the card also move between cards.
 */
export function Story({ position, direction, goTo, goHome, searchTag }) {
  const { s, c } = position;
  const section = sections[s];
  const card = section.cards[c];
  const total = section.cards.length;
  const coarse = useCoarsePointer();
  const mainRef = useRef(null);
  const pointer = useRef(null);
  const headingId = `card-title-${section.id}-${card.id}`;

  const next = useCallback(() => {
    if (c < total - 1) goTo(s, c + 1);
    else if (s < sections.length - 1) goTo(s + 1, 0);
    else goHome();
  }, [s, c, total, goTo, goHome]);

  const prev = useCallback(() => {
    if (c > 0) goTo(s, c - 1);
    else if (s > 0) goTo(s - 1, sections[s - 1].cards.length - 1);
    else goHome();
  }, [s, c, goTo, goHome]);

  // Keyboard: ← → move, Esc goes home.
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest?.('input, textarea, select')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Escape') {
        goHome();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, goHome]);

  // Start each card at the top.
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [s, c]);

  const onPointerDown = (e) => {
    pointer.current = { x: e.clientX, y: e.clientY, target: e.target };
  };
  const onPointerCancel = () => {
    pointer.current = null;
  };
  const onPointerUp = (e) => {
    const start = pointer.current;
    pointer.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5 && e.pointerType !== 'mouse') {
      if (dx < 0) next();
      else prev();
      return;
    }
    const isTap = Math.abs(dx) < TAP_PX && Math.abs(dy) < TAP_PX;
    if (!coarse || !isTap || isInteractive(start.target)) return;
    if (window.getSelection()?.toString()) return;
    const rect = mainRef.current.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width * 0.3) prev();
    else next();
  };

  const nextSection = sections[s + 1];
  const prevSection = sections[s - 1];
  const nextLabel =
    c < total - 1
      ? { small: null, main: 'Next' }
      : nextSection
        ? { small: 'Next section', main: nextSection.title }
        : { small: 'The end', main: 'Back to menu' };
  const backLabel =
    c > 0
      ? { small: null, main: 'Go back' }
      : prevSection
        ? { small: 'Previous section', main: prevSection.title }
        : { small: null, main: 'Menu' };

  return (
    <div
      className={[
        'screen story',
        section.motif && `story--${section.motif}`,
        card.design && `story--design-${card.design}`,
        card.art && `story--art-${card.art}`,
      ]
        .filter(Boolean)
        .join(' ')}
      style={themeVars(cardTheme(section, c))}
    >
      {section.motif === 'code' && (
        <div className="ide-gutter" aria-hidden="true">
          {GUTTER.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      )}
      <header className="story__header">
        <nav className="progress" aria-label={`${section.title}: cards`}>
          {section.cards.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className="progress__seg"
              data-state={i < c ? 'done' : i === c ? 'current' : 'todo'}
              aria-label={`Card ${i + 1} of ${total}: ${item.title}`}
              aria-current={i === c ? 'step' : undefined}
              onClick={() => goTo(s, i)}
            >
              <span key={i === c ? `current-${c}` : 'bar'} />
            </button>
          ))}
        </nav>
        <div className="story__bar">
          <p className="chip">
            <span>{section.title}</span>
            <span className="chip__count">
              {c + 1}/{total}
            </span>
          </p>
          <button type="button" className="icon-btn" onClick={goHome} aria-label="Home: back to the menu" title="Home">
            <HomeIcon />
          </button>
        </div>
        {section.motif === 'career' && <Timeline cards={section.cards} current={c} onSelect={(i) => goTo(s, i)} />}
        {section.motif === 'code' && (
          // Editor-style file tabs; a pointer shortcut that mirrors the progress bar above.
          <div className="ide-tabs" aria-hidden="true">
            {section.cards.map((item, i) => (
              <button
                key={item.id}
                type="button"
                tabIndex={-1}
                className="ide-tab"
                data-active={i === c}
                onClick={() => goTo(s, i)}
              >
                {item.file ?? item.id}
              </button>
            ))}
          </div>
        )}
      </header>

      <main
        ref={mainRef}
        className="story__main"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.article
            key={`${section.id}-${card.id}`}
            className={`card card--${card.type}`}
            aria-labelledby={headingId}
            custom={direction}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <CardBody
              card={card}
              headingId={headingId}
              variant={s + c}
              motif={section.motif}
              index={c}
              onTag={searchTag}
            />
          </motion.article>
        </AnimatePresence>
      </main>

      <footer className="story__footer">
        <button type="button" className="nav-btn nav-btn--back" onClick={prev}>
          <ArrowLeft />
          <span>
            {backLabel.small && <small>{backLabel.small}</small>}
            {backLabel.main}
          </span>
        </button>
        <button type="button" className="nav-btn nav-btn--next" onClick={next}>
          <span>
            {nextLabel.small && <small>{nextLabel.small}</small>}
            {nextLabel.main}
          </span>
          <ArrowRight />
        </button>
      </footer>

      <p className="sr-only" aria-live="polite">
        {`${section.title}, card ${c + 1} of ${total}: ${card.title}`}
      </p>
    </div>
  );
}
