// One colour family per section. Each section has a main tone and a deep
// tone; cards alternate between the two so a section reads as one colour
// without every card looking the same. `ink` is for the intro and the menu.
// bg/fg pairs are chosen for strong contrast (all >= 7:1).
export const themes = {
  ink: { bg: '#14101F', fg: '#F7F3FF', accent: '#D9FF43', accent2: '#FF5FA8' },

  // About: terminal green, with code in the background
  code: { bg: '#07160E', fg: '#D7FBE4', accent: '#3DFF8B', accent2: '#1F9E57' },
  'code-deep': { bg: '#0D2618', fg: '#E3FFEC', accent: '#7CFFB0', accent2: '#2FC46F' },

  // University: violet
  violet: { bg: '#4B22E0', fg: '#FFFFFF', accent: '#B9A6FF', accent2: '#2A0E99' },
  'violet-deep': { bg: '#24107A', fg: '#F1EDFF', accent: '#8F74FF', accent2: '#5B3BF0' },

  // Work: tangerine
  tangerine: { bg: '#FF6A2B', fg: '#230800', accent: '#FFC4A6', accent2: '#B33200' },
  'tangerine-deep': { bg: '#8F2600', fg: '#FFF0E8', accent: '#FF8A55', accent2: '#FFC4A6' },

  // Projects: pink
  pink: { bg: '#FF6EB4', fg: '#2B0418', accent: '#FFD0E7', accent2: '#B0125E' },
  'pink-deep': { bg: '#8C0C4B', fg: '#FFEFF7', accent: '#FF7DBE', accent2: '#FFC2E0' },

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
