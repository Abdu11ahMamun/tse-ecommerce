import { useState } from 'react';
import { loadList, logAction, saveList } from './storage';

// A list kept in the browser, standing in for an API resource.
export function useStored<T extends { id: number }>(key: string, seed: () => T[]) {
  const [rows, setRows] = useState<T[]>(() => loadList(key, seed));
  const write = (next: T[], action: string) => {
    setRows(next);
    saveList(key, next);
    logAction(action);
  };
  return {
    rows,
    save: (row: T, what: string) => {
      const id = row.id || Math.max(0, ...rows.map((r) => r.id)) + 1;
      write(row.id ? rows.map((r) => (r.id === id ? row : r)) : [...rows, { ...row, id }], `${row.id ? 'Updated' : 'Added'} ${what}`);
    },
    remove: (id: number, what: string) => write(rows.filter((r) => r.id !== id), `Deleted ${what}`),
  };
}
