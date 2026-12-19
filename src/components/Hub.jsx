import { motion } from 'motion/react';
import { profile, sections } from '../data/resume.js';
import { themeVars } from '../themes.js';
import { DownloadIcon, PlayIcon } from './Icons.jsx';
import { SearchBox } from './SearchBox.jsx';
import { Shapes } from './Shapes.jsx';
import { CodeBackdrop } from './CodeBackdrop.jsx';
import { TileArt } from './Motifs.jsx';
import { rise } from './variants.js';

const stagger = { enter: {}, center: { transition: { staggerChildren: 0.07 } } };

function countLabel(n) {
  return `${n} ${n === 1 ? 'card' : 'cards'}`;
}

// Page 2: the menu. Search, play everything in order, or jump to a section.
export function Hub({ initialQuery, goTo, replayIntro, onQueryChange }) {
  return (
    <div className="screen hub" style={themeVars('ink')}>
      <Shapes variant={1} kind="hub" />
      <header className="hub__top">
        <span className="wordmark">{profile.name}</span>
        <div className="hub__links">
          {profile.cvUrl && (
            <a className="btn btn--small" href={profile.cvUrl} download>
              <DownloadIcon /> Download CV
            </a>
          )}
          <button type="button" className="link-btn" onClick={replayIntro}>
            Replay intro
          </button>
        </div>
      </header>

      <motion.main className="hub__inner" variants={stagger} initial="enter" animate="center">
        <motion.p variants={rise} className="kicker">
          {profile.role} · Edinburgh AI & CS graduate
        </motion.p>
        <motion.h1 variants={rise} className="hub__title">
          What do you want to know <em>about me?</em>
        </motion.h1>

        <motion.div variants={rise}>
          <SearchBox
            initialQuery={initialQuery}
            onQueryChange={onQueryChange}
            onSelect={(o) => goTo(o.sectionIndex, o.cardIndex)}
          />
        </motion.div>

        <motion.div variants={rise} className="hub__actions">
          <button type="button" className="btn btn--primary" onClick={() => goTo(0, 0)}>
            <PlayIcon /> Play the whole story
          </button>
          <span className="hub__or">or jump to a section</span>
        </motion.div>

        <motion.ul variants={rise} className="tiles">
          {sections.map((section, i) => (
            <li key={section.id}>
              <button type="button" className={`tile${section.motif ? ` tile--${section.motif}` : ''}`} style={themeVars(section.theme)} onClick={() => goTo(i, 0)}>
                {section.motif === 'code' && <CodeBackdrop kind="tile" />}
                {section.motif && section.motif !== 'code' && <TileArt motif={section.motif} />}
                {!section.motif && <Shapes variant={i + 2} kind="tile" />}
                <span className="tile__count">{countLabel(section.cards.length)}</span>
                <span className="tile__title">{section.title}</span>
                <span className="tile__blurb">{section.blurb}</span>
              </button>
            </li>
          ))}
        </motion.ul>
      </motion.main>
    </div>
  );
}
