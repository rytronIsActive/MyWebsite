// Duotone palettes. Each card picks one by name in src/data/resume.js.
// bg/fg pairs are chosen for strong contrast (all >= 6:1).
export const themes = {
  ink: { bg: '#14101F', fg: '#F7F3FF', accent: '#D9FF43', accent2: '#FF5FA8' },
  violet: { bg: '#4B22E0', fg: '#FFF4FB', accent: '#FF8BD6', accent2: '#D9FF43' },
  lime: { bg: '#D9FF43', fg: '#16240A', accent: '#4B22E0', accent2: '#FF5FA8' },
  tangerine: { bg: '#FF5B24', fg: '#1C0B2B', accent: '#FFD43B', accent2: '#4B22E0' },
  pink: { bg: '#FF5FA8', fg: '#26062F', accent: '#D9FF43', accent2: '#4B22E0' },
  aqua: { bg: '#2FE3C6', fg: '#0D1A3A', accent: '#4B22E0', accent2: '#FF5B24' },
  cream: { bg: '#FFF0DA', fg: '#251646', accent: '#FF5B24', accent2: '#4B22E0' },
};

export function themeVars(name) {
  const t = themes[name] ?? themes.ink;
  return {
    '--bg': t.bg,
    '--fg': t.fg,
    '--accent': t.accent,
    '--accent2': t.accent2,
  };
}
