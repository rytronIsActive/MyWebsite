// Decorative, animated shapes in the card's accent colours.
// Purely visual: hidden from assistive technology.

function starPoints(n = 12, outer = 50, inner = 31) {
  const pts = [];
  for (let i = 0; i < n * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

const STAR_12 = starPoints(12, 50, 31);
const STAR_8 = starPoints(8, 50, 24);

const Star = ({ className, points = STAR_12 }) => (
  <svg className={`shape shape--star ${className}`} viewBox="0 0 100 100"><polygon points={points} /></svg>
);
const Ring = ({ className }) => (
  <svg className={`shape shape--ring ${className}`} viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" /></svg>
);
const Squiggle = ({ className }) => (
  <svg className={`shape shape--squiggle ${className}`} viewBox="0 0 120 50">
    <path d="M6 25 Q 19 4 32 25 T 58 25 T 84 25 T 110 25" />
  </svg>
);
const Stripes = ({ className }) => (
  <svg className={`shape shape--stripes ${className}`} viewBox="0 0 100 100">
    {[8, 32, 56, 80].map((y) => (
      <rect key={y} x="0" y={y} width="100" height="13" rx="6.5" />
    ))}
  </svg>
);
const Circle = ({ className }) => <span className={`shape shape--circle ${className}`} />;
const Pill = ({ className }) => <span className={`shape shape--pill ${className}`} />;

export function Shapes({ variant = 0, kind = 'poster' }) {
  const v = ((variant % 4) + 4) % 4;
  return (
    <div className={`shapes shapes--${kind}`} data-variant={v} aria-hidden="true">
      {v === 0 && (
        <>
          <Circle className="a" />
          <Star className="b spin" />
          <Squiggle className="c float" />
        </>
      )}
      {v === 1 && (
        <>
          <Ring className="a spin-rev" />
          <Pill className="b float" />
          <Circle className="c float-alt" />
        </>
      )}
      {v === 2 && (
        <>
          <Star className="a spin-slow" points={STAR_8} />
          <Circle className="b float" />
          <Squiggle className="c float-alt" />
        </>
      )}
      {v === 3 && (
        <>
          <Stripes className="a" />
          <Circle className="b float" />
          <Star className="c spin" points={STAR_8} />
        </>
      )}
    </div>
  );
}
