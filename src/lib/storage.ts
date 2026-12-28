// Stands in for the database until the API exists. Storage can be blocked, so it is guarded.
export function loadList<T>(key: string, fallback: () => T[]): T[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (Array.isArray(saved)) return saved;
  } catch {
    /* use the sample data */
  }
  return fallback();
}

export function saveList(key: string, list: unknown[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export function loadObject<T extends object>(key: string, fallback: T): T {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (saved && typeof saved === 'object') return { ...fallback, ...saved };
  } catch {
    /* use the sample data */
  }
  return fallback;
}

export function saveObject(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export type AuditEntry = { at: string; action: string };
export function logAction(action: string) {
  saveList('tse-audit', [{ at: new Date().toISOString(), action }, ...loadList<AuditEntry>('tse-audit', () => [])].slice(0, 100));
}

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
