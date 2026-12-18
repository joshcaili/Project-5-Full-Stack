export function parseCatalog(payload) {
  if (!payload || !Array.isArray(payload.data)) {
    throw new Error('Tenrai sent an invalid catalog. Please retry.');
  }

  const titles = new Map();
  for (const item of payload.data) {
    if (!item) continue;
    if (!Number.isSafeInteger(item.mal_id) || item.mal_id <= 0 ||
        typeof item.title !== 'string' || !item.title.trim()) continue;

    const authors = [];
    if (Array.isArray(item.authors)) {
      for (const author of item.authors) {
        if (!author) continue;
        if (typeof author.name !== 'string') continue;
        if (!author.name.trim()) continue;
        authors.push(author);
      }
    }
    titles.set(item.mal_id, { ...item, title: item.title.trim(), authors });
  }
  if (payload.data.length && !titles.size) {
    throw new Error('No readable manga records were found. Please retry.');
  }
  return [...titles.values()];
}
