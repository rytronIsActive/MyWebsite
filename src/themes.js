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

  // University one-offs: a tartan card and an Edinburgh sandstone card
  tartan: { bg: '#123524', fg: '#F6EEDC', accent: '#C8102E', accent2: '#E3B23C' },
  sandstone: { bg: '#C8AD86', fg: '#2A1E12', accent: '#6B4A2B', accent2: '#3F4650' },

  // Projects: the list card, then one theme per project
  projects: { bg: '#24082F', fg: '#FDEBF4', accent: '#FF4F9A', accent2: '#FFB86B' },
  'projects-deep': { bg: '#3A0D4A', fg: '#FDEBF4', accent: '#FF4F9A', accent2: '#FFB86B' },
  xray: { bg: '#060B14', fg: '#DCEBFF', accent: '#7FC8FF', accent2: '#38BDF8' },
  shop: { bg: '#EAEDED', fg: '#0F1111', accent: '#FF9900', accent2: '#131921' },
  shoe: { bg: '#FFE8D6', fg: '#2A1406', accent: '#FF5A1F', accent2: '#1D3557' },
  heart: { bg: '#FDE8EC', fg: '#3A0A16', accent: '#D7263D', accent2: '#F7A1AF' },
  lidar: { bg: '#070B14', fg: '#E6F1FF', accent: '#A3E635', accent2: '#22D3EE' },
  berries: { bg: '#F1F8EC', fg: '#173A12', accent: '#E63946', accent2: '#2D6A4F' },

  // Links: bright ocean blue
  ocean: { bg: '#14A9E8', fg: '#03263B', accent: '#E0F6FF', accent2: '#03537A' },
  'ocean-deep': { bg: '#03537A', fg: '#E0F6FF', accent: '#14A9E8', accent2: '#E0F6FF' },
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
