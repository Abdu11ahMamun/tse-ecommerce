import type { ReactNode } from 'react';

export default function Table({ head, rows, empty = 'Nothing here yet.' }: { head: string[]; rows: { key: string | number; cells: ReactNode[] }[]; empty?: string }) {
  return (
    <section className="card" style={{ overflow: 'hidden' }}>
      <div className="scroll-x">
        <table className="tbl" style={{ minWidth: head.length * 130 }}>
          <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r.key}>{r.cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
            {rows.length === 0 && <tr><td colSpan={head.length} className="muted">{empty}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
