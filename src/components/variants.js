// Shared animation variants. Cards animate between three named states:
// enter (before), center (on screen), exit (leaving). Children that use
// the same names follow their card automatically, with a stagger.

const spring = { type: 'spring', stiffness: 260, damping: 26 };

export const cardVariants = {
  enter: (dir) => ({ opacity: 0, x: dir * 70 }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.2, 0.8, 0.2, 1], staggerChildren: 0.06, delayChildren: 0.04 },
  },
  exit: (dir) => ({ opacity: 0, x: dir * -70, transition: { duration: 0.18 } }),
};

export const rise = {
  enter: { opacity: 0, y: 26 },
  center: { opacity: 1, y: 0, transition: spring },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

export const pop = {
  enter: { opacity: 0, scale: 0.86, rotate: -3 },
  center: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 190, damping: 17 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};
