import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data/resume.js';
import { themeVars } from '../themes.js';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { useCoarsePointer } from '../hooks/useCoarsePointer.js';
import { ArrowRight } from './Icons.jsx';
import { Shapes } from './Shapes.jsx';

const HI = 'Hi,';
const LINE = `I am ${profile.firstName}`;
const START_DELAY_MS = 450;
const PAUSE_AFTER_HI_MS = 650;
const IGNORED_KEYS = new Set(['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock']);

// Page 1, the hook: "Hi," typed out, a beat, then "I am Ryan" typed out.
// Any key or click finishes the animation; the next one moves on.
export function Intro({ onDone }) {
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const [typingHi, setTypingHi] = useState(false);
  const [typingLine, setTypingLine] = useState(false);
  const [skipped, setSkipped] = useState(Boolean(reduced));
  const hi = useTypewriter(HI, { start: typingHi, skip: skipped, speed: 170 });
  const { typed, done } = useTypewriter(LINE, { start: typingLine, skip: skipped, speed: 95 });
  const buttonRef = useRef(null);

  useEffect(() => {
    const id = window.setTimeout(() => setTypingHi(true), START_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hi.done) return undefined;
    const id = window.setTimeout(() => setTypingLine(true), PAUSE_AFTER_HI_MS);
    return () => window.clearTimeout(id);
  }, [hi.done]);

  useEffect(() => {
    if (done) buttonRef.current?.focus({ preventScroll: true });
  }, [done]);

  const activate = useCallback(() => {
    if (!done) {
      setSkipped(true);
      setTypingHi(true);
      setTypingLine(true);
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
        <h1 className="intro__title" aria-label={`${HI} ${LINE}`}>
          <span className="intro__hi" aria-hidden="true">
            {hi.typed}
            {!typingLine && <span className="caret" />}
          </span>
          <span className="intro__line" aria-hidden="true">
            {typed}
            {typingLine && <span className="caret" data-done={done} />}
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
