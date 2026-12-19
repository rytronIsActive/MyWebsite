import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCountUp } from '../hooks/useCountUp.js';
import { Shapes } from './Shapes.jsx';
import { Vinyl } from './Motifs.jsx';

const SLIDE_MS = 4500;

// The right-hand panel of a feature card: a slideshow when the card has
// media (with the big number as a sticker, if there is one), otherwise a
// big-number poster.
export function Visual({ card, variant = 0, motif }) {
  if (card.media?.length) return <Slideshow media={card.media} stat={card.stat} />;
  if (card.stat) return <StatPoster stat={card.stat} variant={variant} motif={motif} />;
  return null;
}

export function StatPoster({ stat, variant, motif }) {
  const reduced = useReducedMotion();
  const display = useCountUp(stat.value, { disabled: reduced });
  const length = String(stat.value).length;
  const size = length <= 3 ? 'xl' : length <= 5 ? 'lg' : 'md';
  const spoken = [stat.prefix, stat.value, stat.label].filter(Boolean).join(' ');

  return (
    <div className="poster" data-size={size} data-motif={motif}>
      {motif === 'vinyl' ? <Vinyl className="poster__vinyl" /> : <Shapes variant={variant} kind="poster" />}
      <p className="poster__content">
        <span className="sr-only">{spoken}</span>
        <span aria-hidden="true">
          {stat.prefix && <span className="poster__prefix">{stat.prefix}</span>}
          <span className="poster__value">{display}</span>
          <span className="poster__label">{stat.label}</span>
        </span>
      </p>
    </div>
  );
}

function Sticker({ stat }) {
  const spoken = [stat.prefix, stat.value, stat.label].filter(Boolean).join(' ');
  return (
    <p className="sticker">
      <span className="sr-only">{spoken}</span>
      <span aria-hidden="true">
        <span className="sticker__value">{[stat.prefix, stat.value].filter(Boolean).join(' ')}</span>
        <span className="sticker__label">{stat.label}</span>
      </span>
    </p>
  );
}

function Slideshow({ media, stat }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = media.length;

  const item = media[index];
  // A video stays up until it is changed by hand, so it can play through.
  const holding = item.type === 'video';

  useEffect(() => {
    if (count < 2 || paused || reduced || holding) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [count, paused, reduced, holding]);

  return (
    <div
      className="slideshow"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={item.src}
          className="slideshow__frame"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {item.type === 'video' ? (
            <video
              src={item.src}
              poster={item.poster}
              autoPlay={!reduced}
              controls={Boolean(reduced)}
              muted
              loop
              playsInline
              aria-label={item.alt}
              data-fit={item.fit}
            />
          ) : (
            <img src={item.src} alt={item.alt ?? ''} loading="lazy" data-fit={item.fit} />
          )}
        </motion.div>
      </AnimatePresence>
      {stat && <Sticker stat={stat} />}
      {count > 1 && (
        <div className="slideshow__dots">
          {media.map((m, i) => (
            <button
              key={m.src}
              type="button"
              className="slideshow__dot"
              aria-label={`Show item ${i + 1} of ${count}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
