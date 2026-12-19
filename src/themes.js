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

  // Work: charcoal and signal orange
  career: { bg: '#15191F', fg: '#F4F1EA', accent: '#FF7A1A', accent2: '#FFC857' },
  'career-deep': { bg: '#FF7A1A', fg: '#160B03', accent: '#15191F', accent2: '#FFF1E2' },

  // Projects: midnight plum and hot pink
  vinyl: { bg: '#24082F', fg: '#FDEBF4', accent: '#FF4F9A', accent2: '#FFB86B' },
  'vinyl-deep': { bg: '#FF4F9A', fg: '#24082F', accent: '#24082F', accent2: '#FFE3EF' },

  // Links: airmail blue and red
  airmail: { bg: '#E3EDFF', fg: '#0B2A6F', accent: '#E63946', accent2: '#1D4ED8' },
  'airmail-deep': { bg: '#0B2A6F', fg: '#E3EDFF', accent: '#FF5A66', accent2: '#7FA7FF' },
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
