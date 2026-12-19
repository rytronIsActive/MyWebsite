import { useEffect, useState } from 'react';

// Types `text` out one character at a time once `start` is true.
// `skip` jumps straight to the full text.
export function useTypewriter(text, { start = true, speed = 85, skip = false } = {}) {
  const [count, setCount] = useState(skip ? text.length : 0);

  useEffect(() => {
    if (skip) {
      setCount(text.length);
      return undefined;
    }
    if (!start) return undefined;
    if (count >= text.length) return undefined;
    const id = window.setTimeout(() => setCount((c) => c + 1), speed);
    return () => window.clearTimeout(id);
  }, [start, skip, count, text, speed]);

  return { typed: text.slice(0, count), done: count >= text.length };
}
