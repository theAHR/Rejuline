const PREVIEW_MAX = 240;

export function buildPreview(text?: string) {
  if (!text) return "";
  if (text.length <= PREVIEW_MAX) return text;
  return `${text.slice(0, PREVIEW_MAX).trimEnd()}…`;
}

export function parseBullets(text?: string) {
  if (!text) return { text: "", bullets: [] as string[] };
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const bullets: string[] = [];
  const plain: string[] = [];

  lines.forEach((line) => {
    if (!line) return;
    const match = line.match(/^[•\-*]\s*(.+)/);
    if (match) bullets.push(match[1]);
    else plain.push(line);
  });

  return { text: plain.join("\n"), bullets };
}

export function prepareCards<T extends { description?: string; type?: string }>(
  cards: T[]
) {
  return cards.map((card) => {
    if (card.type === "ingredients") return card;
    const { text, bullets } = parseBullets(card.description);
    return {
      ...card,
      description: text,
      descriptionBullets: bullets,
      previewDescription: buildPreview(text),
    };
  });
}
