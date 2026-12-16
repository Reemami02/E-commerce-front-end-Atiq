// small helpers shared by templates

export function shortId(id: string | undefined | null): string {
  return id ? '#' + id.slice(-6).toUpperCase() : '';
}

export function toDateInput(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function paragraphsOf(text: string | string[] | undefined | null): string[] {
  if (!text) return [];
  const list = Array.isArray(text) ? text : text.split(/\n\s*\n|\n/);
  return list.map((p) => p.trim()).filter((p) => p.length > 0);
}
