// One colour family per section. Each section has a main tone and a deep
// tone; cards alternate between the two so a section reads as one colour
// without every card looking the same. `ink` is for the intro and the menu.
// bg/fg pairs are chosen for strong contrast (all >= 7:1).
export const themes = {
  ink: { bg: '#14101F', fg: '#F7F3FF', accent: '#D9FF43', accent2: '#FF5FA8' },

  // About: terminal green, with code in the background
  code: { bg: '#07160E', fg: '#D7FBE4', accent: '#3DFF8B', accent2: '#1F9E57' },
  'code-deep': { bg: '#0D2618', fg: '#E3FFEC', accent: '#7CFFB0', accent2: '#2FC46F' },

  // University: parchment and navy, with gold
  academic: { bg: '#F3EBDD', fg: '#13213F', accent: '#A47E24', accent2: '#7B1E2B' },
  'academic-deep': { bg: '#13213F', fg: '#F3EBDD', accent: '#D4AF5A', accent2: '#E9D9B6' },

  // Work: cobalt blue and sunshine yellow
  career: { bg: '#2340D8', fg: '#FFFFFF', accent: '#FFD23F', accent2: '#FFE58A' },
  'career-deep': { bg: '#FFD23F', fg: '#101A4D', accent: '#2340D8', accent2: '#FFFFFF' },

  // Projects: midnight plum and hot pink
  vinyl: { bg: '#24082F', fg: '#FDEBF4', accent: '#FF4F9A', accent2: '#FFB86B' },
  'vinyl-deep': { bg: '#FF4F9A', fg: '#24082F', accent: '#24082F', accent2: '#FFE3EF' },

  // Links: lime
  lime: { bg: '#D9FF43', fg: '#152300', accent: '#8BC400', accent2: '#4A6B00' },
  'lime-deep': { bg: '#2E4200', fg: '#F3FFD0', accent: '#B6F000', accent2: '#D9FF43' },
};

// The theme a card is drawn in: a card may name its own, otherwise it takes
// its section's colour, alternating main and deep tones.
export function cardTheme(section, cardIndex) {
  const card = section.cards[cardIndex];
  if (card?.theme) return card.theme;
  return cardIndex % 2 === 0 ? section.theme : `${section.theme}-deep`;
}

export function themeVars(name) {
  const t = themes[name] ?? themes.ink;
  return {
    '--bg': t.bg,
    '--fg': t.fg,
    '--accent': t.accent,
    '--accent2': t.accent2,
  };
}
