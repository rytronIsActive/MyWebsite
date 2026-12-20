// One illustration per project, drawn to match what the project did.
// The pictures are decorative (hidden from assistive technology); the
// stat underneath is read out.

const SEG = ['#FF5D73', '#FFB020', '#4ADE80', '#38BDF8', '#A78BFA', '#F472B6'];
const LEVELS = ['L1', 'L2', 'L3', 'L4', 'L5'];

// Lumbosacral radiograph: an X-ray film with the six levels segmented.
function XRay() {
  return (
    <svg className="xray" viewBox="0 0 300 330" aria-hidden="true">
      <defs>
        <radialGradient id="xray-film" cx="50%" cy="45%" r="70%">
          <stop offset="0" stopColor="#24344d" />
          <stop offset="1" stopColor="#05080d" />
        </radialGradient>
        <linearGradient id="xray-bone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f3f8ff" stopOpacity="0.92" />
          <stop offset="1" stopColor="#b9c8dc" stopOpacity="0.75" />
        </linearGradient>
        <filter id="xray-glow">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <rect width="300" height="330" rx="10" fill="url(#xray-film)" />
      {/* soft tissue and pelvis */}
      <ellipse cx="150" cy="170" rx="120" ry="150" fill="#9fb4d4" opacity="0.07" />
      <path d="M40 250 Q70 205 112 262 L108 318 Q60 318 40 250 Z M260 250 Q230 205 188 262 L192 318 Q240 318 260 250 Z" fill="#c9d6ea" opacity="0.22" />
      <g filter="url(#xray-glow)" opacity="0.55">
        {LEVELS.map((l, i) => (
          <rect key={l} x="98" y={22 + i * 46} width="104" height="34" rx="9" fill="#fff" />
        ))}
      </g>
      {LEVELS.map((l, i) => {
        const y = 22 + i * 46;
        return (
          <g key={l}>
            <path d={`M98 ${y + 12} L64 ${y + 6} M202 ${y + 12} L236 ${y + 6}`} stroke="url(#xray-bone)" strokeWidth="7" strokeLinecap="round" />
            <rect x="98" y={y} width="104" height="34" rx="9" fill="url(#xray-bone)" />
            <rect x="94" y={y - 4} width="112" height="42" rx="11" fill={SEG[i]} fillOpacity="0.18" stroke={SEG[i]} strokeWidth="2" />
            <text x="246" y={y + 23} className="xray__label" fill={SEG[i]}>
              {l}
            </text>
          </g>
        );
      })}
      {/* sacrum */}
      <path d="M100 252 L200 252 L182 300 Q150 322 118 300 Z" fill="url(#xray-bone)" />
      <path d="M96 248 L204 248 L186 302 Q150 328 114 302 Z" fill={SEG[5]} fillOpacity="0.18" stroke={SEG[5]} strokeWidth="2" />
      <text x="246" y="284" className="xray__label" fill={SEG[5]}>
        S1
      </text>
      <text x="22" y="34" className="xray__marker">
        R
      </text>
      <rect className="xray__scan" x="0" y="0" width="300" height="3" fill="#7fc8ff" opacity="0.5" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2.2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.4-1.1L21 8H6.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="19.5" r="1.4" fill="currentColor" />
      <circle cx="17" cy="19.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

// Eazy Store: a storefront product page.
function Shop() {
  return (
    <div className="shop" aria-hidden="true">
      <div className="shop__bar">
        <span className="shop__logo">
          eazy<b>store</b>
        </span>
        <span className="shop__search">Search products</span>
        <span className="shop__cart">
          <CartIcon />
          <i>1</i>
        </span>
      </div>
      <div className="shop__nav">
        <span>All</span>
        <span>New in</span>
        <span>Bags</span>
        <span>Tech</span>
        <span>Deals</span>
      </div>
      <div className="shop__page">
        <div className="shop__img">
          <svg viewBox="0 0 120 120">
            <path d="M42 44 Q42 22 60 22 Q78 22 78 44" fill="none" stroke="#131921" strokeWidth="5" strokeLinecap="round" />
            <path d="M26 42 H94 L88 104 Q87 110 80 110 H40 Q33 110 32 104 Z" fill="#ff9900" />
            <path d="M32 58 H88" stroke="#131921" strokeWidth="3" opacity="0.25" />
          </svg>
        </div>
        <div className="shop__info">
          <span className="shop__name">Everyday Tote</span>
          <span className="shop__stars">
            ★★★★<span>★</span> <small>(128)</small>
          </span>
          <span className="shop__price">
            <sup>$</sup>24<sup>99</sup>
          </span>
          <span className="shop__ship">Free delivery tomorrow</span>
          <span className="shop__btn">Add to cart</span>
          <span className="shop__btn shop__btn--buy">Buy now</span>
        </div>
      </div>
    </div>
  );
}

// AI Shoe Vendor: a sneaker and the chatbot's function call.
function Shoe() {
  return (
    <div className="shoe" aria-hidden="true">
      <svg className="shoe__img" viewBox="0 0 260 120">
        <path d="M14 86 Q12 70 30 66 L86 54 Q104 50 116 34 L130 20 Q140 12 150 22 Q170 44 206 58 Q242 70 246 88 L246 96 H14 Z" fill="var(--shoe-upper)" />
        <path d="M116 34 L130 20 Q140 12 150 22 Q160 34 172 42 L136 62 Q124 52 116 34 Z" fill="var(--shoe-panel)" />
        <path d="M128 40 L146 34 M134 48 L154 41 M141 56 L162 48" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 80 Q120 70 200 76" stroke="var(--shoe-panel)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M10 96 H250 Q252 108 240 110 H22 Q8 110 10 96 Z" fill="#fff" stroke="var(--shoe-upper)" strokeWidth="2" />
        <path d="M22 104 H236" stroke="var(--shoe-upper)" strokeWidth="2" strokeDasharray="6 6" opacity="0.5" />
      </svg>
      <div className="chat">
        <p className="chat__msg chat__msg--user">Running shoes in size 42, under $100?</p>
        <p className="chat__call">search_shoes(size=42, max_price=100)</p>
        <p className="chat__msg chat__msg--bot">I found 3 pairs. Want me to add the Aero Runner to your cart?</p>
      </div>
    </div>
  );
}

// ProjectX: an ECG trace on cardiogram paper.
function Heart() {
  // One beat: flat, P wave, Q dip, R spike, S dip, flat, T wave, flat.
  const beat = (x) =>
    `L${x + 14} 100 Q${x + 20} 88 ${x + 26} 100 L${x + 34} 100 L${x + 37} 108 L${x + 42} 30 L${x + 47} 122 L${x + 51} 100 L${x + 62} 100 Q${x + 72} 80 ${x + 82} 100 L${x + 100} 100`;
  let d = 'M0 100';
  for (let i = 0; i < 3; i += 1) d += ` ${beat(i * 100)}`;
  return (
    <svg className="ecg" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="ecg-small" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M6 0 H0 V6" fill="none" stroke="#f4a7b3" strokeWidth="0.5" />
        </pattern>
        <pattern id="ecg-big" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="url(#ecg-small)" />
          <path d="M30 0 H0 V30" fill="none" stroke="#e86a80" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="300" height="200" fill="#fff5f6" />
      <rect width="300" height="200" fill="url(#ecg-big)" />
      <path className="ecg__trace" d={d} fill="none" stroke="#1c0a10" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

// Robust 3D occupancy: a LiDAR sweep around the car, with 3D boxes on what it found.
const TURBO = ['#30123b', '#4662d7', '#36aaf9', '#1ae4b6', '#72fe5e', '#c8ef34', '#faba39', '#f66b19', '#ca2a04'];

function lidarPoints() {
  const pts = [];
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  // rings on the ground, seen from above and behind (perspective squash)
  for (let ring = 1; ring <= 9; ring += 1) {
    const r = ring * 17;
    const n = 26 + ring * 7;
    for (let k = 0; k < n; k += 1) {
      const a = (k / n) * Math.PI * 2 + rand() * 0.05;
      const x = 150 + Math.cos(a) * r * 1.5;
      const y = 236 + Math.sin(a) * r * 0.55;
      if (y < 40 || x < 4 || x > 296) continue;
      pts.push({ x, y, c: TURBO[Math.min(8, ring - 1)] });
    }
  }
  // returns off objects: dense clusters
  const cluster = (cx, cy, w, h, n) => {
    for (let k = 0; k < n; k += 1) pts.push({ x: cx + rand() * w, y: cy + rand() * h, c: '#f8fafc' });
  };
  cluster(64, 150, 44, 26, 70);
  cluster(176, 116, 36, 20, 55);
  cluster(236, 190, 16, 30, 30);
  return pts;
}

const LIDAR = lidarPoints();

function Box3D({ x, y, w, h, dx, dy, label, color }) {
  const back = `M${x + dx} ${y - dy} h${w} v${h} h${-w} Z`;
  const front = `M${x} ${y} h${w} v${h} h${-w} Z`;
  const edges = `M${x} ${y} l${dx} ${-dy} M${x + w} ${y} l${dx} ${-dy} M${x + w} ${y + h} l${dx} ${-dy} M${x} ${y + h} l${dx} ${-dy}`;
  return (
    <g className="lidar__box" stroke={color}>
      <path d={`${back} ${front} ${edges}`} />
      <text x={x} y={y - dy - 5} fill={color}>
        {label}
      </text>
    </g>
  );
}

function Lidar() {
  return (
    <svg className="lidar" viewBox="0 0 300 330" aria-hidden="true">
      <rect width="300" height="330" rx="10" fill="#05070d" />
      {LIDAR.map((p, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="1.5" fill={p.c} />
      ))}
      <Box3D x={60} y={150} w={50} h={30} dx={10} dy={8} label="car" color="#a3e635" />
      <Box3D x={172} y={116} w={42} h={24} dx={8} dy={6} label="car" color="#a3e635" />
      <Box3D x={232} y={188} w={22} h={36} dx={6} dy={5} label="pedestrian" color="#22d3ee" />
      {/* ego vehicle and sensor */}
      <rect x="138" y="226" width="24" height="40" rx="6" fill="#e2e8f0" />
      <circle cx="150" cy="236" r="4" fill="#22d3ee" />
      <circle className="lidar__sweep" cx="150" cy="236" r="40" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="14" y="26" className="lidar__tag">
        LiDAR ground truth · occupancy
      </text>
    </svg>
  );
}

// GaiaBot: strawberries with detection boxes for the three classes.
function Berries() {
  const berry = (x, y, s, ripe) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q-34 4 -30 40 Q-22 78 0 90 Q22 78 30 40 Q34 4 0 0 Z" fill={ripe ? '#e63946' : '#9ccc65'} />
      {[
        [-14, 22],
        [6, 18],
        [-6, 40],
        [14, 42],
        [-16, 56],
        [4, 62],
        [-4, 78],
      ].map(([sx, sy]) => (
        <ellipse key={`${sx}-${sy}`} cx={sx} cy={sy} rx="1.8" ry="2.8" fill={ripe ? '#ffd166' : '#e9f5db'} />
      ))}
      <path d="M-22 2 L-6 -6 L0 -16 L6 -6 L22 2 L8 4 L0 10 L-8 4 Z" fill="#2d6a4f" />
    </g>
  );
  return (
    <svg className="berries" viewBox="0 0 300 330" aria-hidden="true">
      <rect width="300" height="330" rx="10" fill="#dcefd2" />
      <path d="M-10 70 Q80 30 160 60 T310 40" stroke="#52b788" strokeWidth="5" fill="none" />
      <path d="M90 46 Q100 70 92 96 M200 52 Q196 96 214 138 M150 58 Q150 150 158 186" stroke="#40916c" strokeWidth="4" fill="none" />
      <ellipse cx="40" cy="250" rx="60" ry="26" fill="#95d5b2" />
      <ellipse cx="260" cy="280" rx="70" ry="30" fill="#95d5b2" />
      {berry(92, 104, 0.9, true)}
      {berry(214, 146, 0.75, true)}
      {berry(158, 196, 0.62, false)}
      <g className="berries__box berries__box--ripe">
        <rect x="58" y="88" width="68" height="100" />
        <text x="58" y="82">ripe</text>
      </g>
      <g className="berries__box berries__box--ripe">
        <rect x="186" y="132" width="56" height="84" />
        <text x="186" y="126">ripe</text>
      </g>
      <g className="berries__box berries__box--unripe">
        <rect x="134" y="184" width="48" height="70" />
        <text x="134" y="270">unripe</text>
      </g>
      <g className="berries__box berries__box--peduncle">
        <rect x="80" y="40" width="26" height="58" />
        <text x="112" y="56">peduncle</text>
      </g>
    </svg>
  );
}

const ARTS = { xray: XRay, shop: Shop, shoe: Shoe, heart: Heart, lidar: Lidar, berries: Berries };

export function ProjectArt({ kind, stat }) {
  const Art = ARTS[kind];
  if (!Art) return null;
  const spoken = stat ? [stat.prefix, stat.value, stat.label].filter(Boolean).join(' ') : null;
  return (
    <div className={`art-panel art-panel--${kind}`}>
      <div className="art-panel__art">
        <Art />
      </div>
      {stat && (
        <p className="art-panel__stat">
          <span className="sr-only">{spoken}</span>
          <span aria-hidden="true">
            <span className="art-panel__value">{[stat.prefix, stat.value].filter(Boolean).join(' ')}</span>
            <span className="art-panel__label">{stat.label}</span>
          </span>
        </p>
      )}
    </div>
  );
}
