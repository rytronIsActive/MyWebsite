import { motion, useReducedMotion } from 'motion/react';
import { links, profile } from '../data/resume.js';
import { useCountUp } from '../hooks/useCountUp.js';
import { DownloadIcon, ExternalIcon } from './Icons.jsx';
import { CodePanel } from './CodeBackdrop.jsx';
import { MotifArt } from './Motifs.jsx';
import { Shapes } from './Shapes.jsx';
import { Visual } from './Visual.jsx';
import { pop, rise } from './variants.js';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

function Head({ card, headingId, motif, index }) {
  // Projects read like an album: every card after the playlist is a numbered track.
  const track = motif === 'vinyl' && index > 0 ? `Track ${String(index).padStart(2, '0')}` : null;
  return (
    <>
      {card.kicker && (
        <motion.p variants={rise} className="kicker">
          {track && <span className="kicker__track">{track}</span>}
          {card.kicker}
        </motion.p>
      )}
      <motion.h2 variants={rise} className="title" id={headingId} tabIndex={-1}>
        {card.title}
      </motion.h2>
      {card.subtitle && (
        <motion.p variants={rise} className="subtitle">
          {card.subtitle}
        </motion.p>
      )}
      {card.meta && (
        <motion.p variants={rise} className="meta">
          {card.meta}
        </motion.p>
      )}
    </>
  );
}

function Tags({ tags, onTag }) {
  if (!tags?.length) return null;
  return (
    <motion.ul variants={rise} className="tags" aria-label="Skills used (select one to search)">
      {tags.map((tag) => (
        <li key={tag}>
          <button type="button" className="tag" onClick={() => onTag(tag)}>
            {tag}
          </button>
        </li>
      ))}
    </motion.ul>
  );
}

function FeatureCard({ card, headingId, variant, onTag, motif, index }) {
  const hasVisual = Boolean(card.media?.length || card.stat);
  return (
    <div className={`feature${hasVisual ? '' : ' feature--text'}`}>
      <div className="feature__head">
        <Head card={card} headingId={headingId} motif={motif} index={index} />
      </div>
      {hasVisual && (
        <motion.div variants={pop} className="feature__visual">
          <Visual card={card} variant={variant} motif={motif} />
        </motion.div>
      )}
      <div className="feature__body">
        {card.body && (
          <motion.p variants={rise} className="body">
            {card.body}
          </motion.p>
        )}
        {card.bullets?.length > 0 && (
          <motion.ul variants={rise} className="bullets">
            {card.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </motion.ul>
        )}
        <Tags tags={card.tags} onTag={onTag} />
      </div>
    </div>
  );
}

function Art({ variant, card, motif }) {
  if (motif && motif !== 'code' && motif !== 'career') {
    return (
      <motion.div variants={pop} className="split__art split__art--motif">
        <MotifArt motif={motif} />
      </motion.div>
    );
  }
  if (card?.code) {
    return (
      <motion.div variants={pop} className="split__code">
        <CodePanel file={card.file} code={card.code} />
      </motion.div>
    );
  }
  return (
    <motion.div variants={pop} className="split__art">
      <Shapes variant={variant} kind="art" />
    </motion.div>
  );
}

function TopListCard({ card, headingId, variant, motif, index }) {
  return (
    <div className="split">
      <div className="split__head">
        <Head card={card} headingId={headingId} motif={motif} index={index} />
        <Art variant={variant} card={card} motif={motif} />
      </div>
      <ol className="toplist">
        {card.items.map((item, i) => (
          <motion.li variants={rise} key={item.name} className="toplist__item">
            <span className="toplist__rank" aria-hidden="true">
              {motif === 'academic' ? ROMAN[i] : i + 1}
            </span>
            <span>
              <span className="toplist__name">{item.name}</span>
              {item.note && <span className="toplist__note">{item.note}</span>}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function GenresCard({ card, headingId, variant, onTag, motif, index }) {
  return (
    <div className="split">
      <div className="split__head">
        <Head card={card} headingId={headingId} motif={motif} index={index} />
        <Art variant={variant} card={card} motif={motif} />
      </div>
      <div className="genres">
        {card.groups.map((group) => (
          <motion.div variants={rise} key={group.name} className="genre">
            <h3 className="genre__name">{group.name}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item}>
                  <button type="button" className="tag" onClick={() => onTag(item)}>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StatTile({ stat }) {
  const reduced = useReducedMotion();
  const display = useCountUp(stat.value, { disabled: reduced, delay: 350 });
  return (
    <motion.li variants={pop} className="stat-tile">
      <span className="sr-only">{`${stat.value} ${stat.label}`}</span>
      <span className="stat-tile__value" aria-hidden="true">
        {display}
      </span>
      <span className="stat-tile__label" aria-hidden="true">
        {stat.label}
      </span>
    </motion.li>
  );
}

function StatsCard({ card, headingId, variant, motif, index }) {
  return (
    <div className="split">
      <div className="split__head">
        <Head card={card} headingId={headingId} motif={motif} index={index} />
        <Art variant={variant} card={card} motif={motif} />
      </div>
      <ul className="stat-grid">
        {card.stats.map((stat) => (
          <StatTile key={stat.label} stat={stat} />
        ))}
      </ul>
    </div>
  );
}

function LinksCard({ card, headingId, variant, motif, index }) {
  return (
    <div className="split split--links">
      <div className="split__head">
        <Head card={card} headingId={headingId} motif={motif} index={index} />
        {card.body && (
          <motion.p variants={rise} className="body">
            {card.body}
          </motion.p>
        )}
      </div>
      <ul className="link-list">
        {links.map((link) => {
          const external = link.url.startsWith('http');
          return (
            <motion.li variants={rise} key={link.url}>
              <a
                className="link-row"
                href={link.url}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span>
                  <span className="link-row__label">{link.label}</span>
                  <span className="link-row__url">{link.display}</span>
                </span>
                <ExternalIcon />
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </motion.li>
          );
        })}
        {profile.cvUrl && (
          <motion.li variants={rise}>
            <a className="link-row link-row--solid" href={profile.cvUrl} download>
              <span>
                <span className="link-row__label">Download CV</span>
                <span className="link-row__url">PDF</span>
              </span>
              <DownloadIcon />
            </a>
          </motion.li>
        )}
      </ul>
    </div>
  );
}

const renderers = {
  feature: FeatureCard,
  toplist: TopListCard,
  genres: GenresCard,
  stats: StatsCard,
  links: LinksCard,
};

export function CardBody(props) {
  const Renderer = renderers[props.card.type] ?? FeatureCard;
  return <Renderer {...props} />;
}
