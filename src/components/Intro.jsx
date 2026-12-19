import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data/resume.js';
import { themeVars } from '../themes.js';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { useCoarsePointer } from '../hooks/useCoarsePointer.js';
import { ArrowRight } from './Icons.jsx';
import { Shapes } from './Shapes.jsx';

const LINE = `I am ${profile.firstName}`;
const HI_DELAY_MS = 1000;
const IGNORED_KEYS = new Set(['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock']);

// Page 1, the hook: "Hi," first, then "I am Ryan" typed out.
// Any key or click finishes the animation; the next one moves on.
export function Intro({ onDone }) {
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const [typing, setTyping] = useState(false);
  const [skipped, setSkipped] = useState(Boolean(reduced));
  const { typed, done } = useTypewriter(LINE, { start: typing, skip: skipped, speed: 95 });
  const buttonRef = useRef(null);

  useEffect(() => {
    const id = window.setTimeout(() => setTyping(true), HI_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (done) buttonRef.current?.focus({ preventScroll: true });
  }, [done]);

  const activate = useCallback(() => {
    if (!done) {
      setSkipped(true);
      setTyping(true);
    } else {
      onDone();
    }
  }, [done, onDone]);

  useEffect(() => {
    const onKey = (e) => {
      if (IGNORED_KEYS.has(e.key) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target === buttonRef.current && (e.key === 'Enter' || e.key === ' ')) return;
      e.preventDefault();
      activate();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activate]);

  return (
    // The whole screen is a click target; keyboard users get the key handler and the button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className="screen intro" style={themeVars('ink')} onClick={activate}>
      <Shapes variant={0} kind="intro" />
      <div className="intro__inner">
        <h1 className="intro__title" aria-label={`Hi, ${LINE}`}>
          <motion.span
            className="intro__hi"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 13, delay: 0.15 }}
          >
            Hi,
          </motion.span>
          <span className="intro__line" aria-hidden="true">
            {typed}
            <span className="caret" data-done={done} />
          </span>
        </h1>
        <motion.div
          className="intro__rest"
          initial={false}
          animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45, delay: done && !skipped ? 0.25 : 0 }}
          inert={!done}
        >
          <p className="intro__sub">
            {profile.role} in {profile.location} · {profile.education}
          </p>
          <button
            ref={buttonRef}
            type="button"
            className="btn btn--primary"
            onClick={(e) => {
              e.stopPropagation();
              onDone();
            }}
          >
            Let&apos;s go <ArrowRight />
          </button>
          <p className="intro__hint">{coarse ? 'Tap anywhere' : 'Press any key'} to continue</p>
        </motion.div>
      </div>
    </div>
  );
}
