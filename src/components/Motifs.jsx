// Section designs ("motifs") beyond colour. All purely decorative and
// hidden from assistive technology; colours come from the card's theme.

// University: a round seal with text around the edge.
export function Seal({ className = '', text = 'UNIVERSITY OF EDINBURGH · AI & CS · 2021 – 2025 · ' }) {
  return (
    <svg className={`seal ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="seal-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle className="seal__edge" cx="100" cy="100" r="96" />
      <circle className="seal__line" cx="100" cy="100" r="88" />
      <circle className="seal__line" cx="100" cy="100" r="58" />
      <g className="seal__spin">
        <text className="seal__text">
          <textPath href="#seal-ring">{text}</textPath>
        </text>
      </g>
      <text className="seal__mark" x="100" y="114" textAnchor="middle">
        RK
      </text>
    </svg>
  );
}

// Projects: a record, grooves and a label.
export function Vinyl({ className = '' }) {
  return (
    <span className={`vinyl ${className}`} aria-hidden="true">
      <span className="vinyl__label" />
    </span>
  );
}

// Links: a postage stamp with a postmark.
export function Stamp({ className = '' }) {
  return (
    <span className={`stamp ${className}`} aria-hidden="true">
      <span className="stamp__face">
        <span className="stamp__initials">RK</span>
        <span className="stamp__value">AIR MAIL</span>
      </span>
      <svg className="stamp__postmark" viewBox="0 0 160 80">
        <circle cx="40" cy="40" r="32" />
        <circle cx="40" cy="40" r="25" />
        <path d="M80 22 q10 -8 20 0 t20 0 t20 0 M80 40 q10 -8 20 0 t20 0 t20 0 M80 58 q10 -8 20 0 t20 0 t20 0" />
      </svg>
    </span>
  );
}

// Work: the career timeline under the header, one stop per card.
export function Timeline({ cards, current, onSelect }) {
  return (
    <div className="timeline" aria-hidden="true">
      {cards.map((item, i) => (
        <button
          key={item.id}
          type="button"
          tabIndex={-1}
          className="timeline__stop"
          data-state={i < current ? 'done' : i === current ? 'current' : 'todo'}
          onClick={() => onSelect(i)}
        >
          <span className="timeline__dot" />
          <span className="timeline__name">{item.tab ?? item.title}</span>
          {item.when && <span className="timeline__when">{item.when}</span>}
        </button>
      ))}
    </div>
  );
}

// Small decoration for a section's tile on the menu.
export function TileArt({ motif }) {
  if (motif === 'academic') return <Seal className="tile-art tile-art--seal" />;
  if (motif === 'vinyl') return <Vinyl className="tile-art tile-art--vinyl" />;
  if (motif === 'airmail') return <span className="tile-art tile-art--airmail" aria-hidden="true" />;
  if (motif === 'career') {
    return (
      <span className="tile-art tile-art--career" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  }
  return null;
}

// The decoration that replaces the sticker row on list cards.
export function MotifArt({ motif }) {
  if (motif === 'academic') return <Seal className="motif-art" />;
  if (motif === 'vinyl') return <Vinyl className="motif-art motif-art--vinyl" />;
  if (motif === 'airmail') return <Stamp className="motif-art" />;
  return null;
}
