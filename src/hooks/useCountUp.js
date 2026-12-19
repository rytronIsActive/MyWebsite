import { useEffect, useState } from 'react';

// Splits "80–85%" into a leading number (80) and the rest ("–85%"),
// then counts the number up from zero. Non-numeric values pass through.
function splitValue(value) {
  const match = /^(\d+(?:\.\d+)?)(.*)$/s.exec(String(value));
  if (!match) return null;
  const [, num, rest] = match;
  const decimals = num.includes('.') ? num.split('.')[1].length : 0;
  return { target: Number(num), decimals, rest };
}

export function useCountUp(value, { duration = 1100, delay = 250, disabled = false } = {}) {
  const parts = splitValue(value);
  const [display, setDisplay] = useState(() => (parts && !disabled ? `${(0).toFixed(parts.decimals)}${parts.rest}` : String(value)));

  useEffect(() => {
    if (!parts || disabled) {
      setDisplay(String(value));
      return undefined;
    }
    let frame;
    let startTime;
    const tick = (now) => {
      if (startTime === undefined) startTime = now + delay;
      const t = Math.min(Math.max((now - startTime) / duration, 0), 1);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(`${(parts.target * eased).toFixed(parts.decimals)}${parts.rest}`);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, disabled, duration, delay]);

  return display;
}
