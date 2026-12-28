import { useState, type ReactNode } from 'react';
import { useStored } from '../../lib/useStored';
import Page from './Page';
import RecordForm, { type Field } from './RecordForm';
import Table from './Table';

type Props<T> = {
  title: string;
  sub?: string;
  noun: string;
  storeKey: string;
  seed: () => T[];
  fields: Field[];
  columns: [string, (row: T) => ReactNode][];
  blank?: object;
  actions?: (row: T, save: (row: T) => void) => ReactNode;
};

// List with add, edit and delete on one screen.
export default function Crud<T extends { id: number }>({ title, sub, noun, storeKey, seed, fields, columns, blank, actions }: Props<T>) {
  const { rows, save, remove } = useStored<T>(storeKey, seed);
  const [editing, setEditing] = useState<T | 'new' | null>(null);
  return (
    <Page title={title} sub={sub} actions={<button type="button" className="btn btn-primary" onClick={() => setEditing('new')}>Add {noun}</button>}>
      {editing && (
        <section className="card" style={{ padding: 20, maxWidth: 640 }}>
          <RecordForm
            key={editing === 'new' ? 'new' : editing.id}
            fields={fields}
            initial={editing === 'new' ? blank : editing}
            onCancel={() => setEditing(null)}
            onSave={(v) => {
              save({ ...(editing === 'new' ? { ...blank, id: 0 } : editing), ...v } as unknown as T, noun);
              setEditing(null);
            }}
          />
        </section>
      )}
      <Table
        head={[...columns.map((c) => c[0]), 'Actions']}
        rows={rows.map((row) => ({
          key: row.id,
          cells: [
            ...columns.map((c) => c[1](row)),
            <span style={{ whiteSpace: 'nowrap', display: 'flex', gap: 12 }}>
              {actions?.(row, (next) => save(next, noun))}
              <button type="button" className="link" onClick={() => { setEditing(row); window.scrollTo(0, 0); }}>Edit</button>
              <button type="button" className="bad" onClick={() => confirm(`Delete this ${noun}?`) && remove(row.id, noun)}>Delete</button>
            </span>,
          ],
        }))}
      />
    </Page>
  );
}
