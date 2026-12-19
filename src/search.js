import { sections } from './data/resume.js';

// One entry per card, with its text split into weighted fields.
function cardFields(card) {
  const text = [card.body, ...(card.bullets ?? [])];
  const tags = [...(card.tags ?? [])];
  for (const item of card.items ?? []) {
    tags.push(item.name);
    if (item.note) text.push(item.note);
  }
  for (const group of card.groups ?? []) {
    tags.push(group.name, ...group.items);
  }
  for (const stat of card.stats ?? []) text.push(`${stat.value} ${stat.label}`);
  if (card.stat) text.push(`${card.stat.value} ${card.stat.label}`);
  return {
    title: card.title ?? '',
    sub: [card.subtitle, card.kicker, card.meta].filter(Boolean).join(' · '),
    tags,
    text: text.filter(Boolean),
  };
}

const index = sections.flatMap((section, sectionIndex) =>
  section.cards.map((card, cardIndex) => ({
    key: `${section.id}-${card.id}`,
    section,
    sectionIndex,
    cardIndex,
    card,
    ...cardFields(card),
  })),
);

function snippetAround(text, q, radius = 48) {
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return text.slice(0, radius * 2);
  const start = Math.max(0, i - radius);
  const end = Math.min(text.length, i + q.length + radius);
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
}

/*
 * Returns options for the search dropdown: matching sections first,
 * then individual cards ranked by where the query matched.
 */
export function search(query, limit = 8) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const sectionHits = sections
    .map((section, sectionIndex) => ({ section, sectionIndex }))
    .filter(({ section }) => section.title.toLowerCase().includes(q) || section.id.includes(q))
    .map(({ section, sectionIndex }) => ({
      key: `section-${section.id}`,
      kind: 'section',
      label: section.title,
      detail: section.blurb,
      sectionIndex,
      cardIndex: 0,
    }));

  const cardHits = [];
  for (const entry of index) {
    let score = 0;
    let match = null;
    const exactTag = entry.tags.find((t) => t.toLowerCase() === q);
    const partialTag = entry.tags.find((t) => t.toLowerCase().includes(q));
    if (exactTag) {
      score += 10;
      match = { kind: 'tag', value: exactTag };
    } else if (partialTag) {
      score += 6;
      match = { kind: 'tag', value: partialTag };
    }
    if (entry.title.toLowerCase().includes(q)) score += 5;
    if (entry.sub.toLowerCase().includes(q)) score += 3;
    const textHit = entry.text.find((t) => t.toLowerCase().includes(q));
    if (textHit) {
      score += 1;
      if (!match) match = { kind: 'text', value: snippetAround(textHit, q) };
    }
    if (score > 0) {
      if (entry.card.bullets?.length) score += 0.5;
      cardHits.push({
        key: entry.key,
        kind: 'card',
        label: entry.title,
        section: entry.section.title,
        detail: match ? (match.kind === 'tag' ? `Uses ${match.value}` : match.value) : entry.sub,
        sectionIndex: entry.sectionIndex,
        cardIndex: entry.cardIndex,
        score,
      });
    }
  }
  cardHits.sort((a, b) => b.score - a.score || a.sectionIndex - b.sectionIndex || a.cardIndex - b.cardIndex);

  return [...sectionHits, ...cardHits].slice(0, limit);
}

export const suggestions = ['Java', 'Spring Boot', 'React', 'SQL', 'Docker'];
