import { useState } from 'react';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { useOrders, when } from '../../lib/adminData';
import { loadList, saveList } from '../../lib/storage';

export default function Calls() {
  const { orders } = useOrders();
  const [done, setDone] = useState(() => loadList<string>('tse-called', () => []));
  const toggle = (n: string) => {
    const next = done.includes(n) ? done.filter((x) => x !== n) : [...done, n];
    setDone(next);
    saveList('tse-called', next);
  };
  const waiting = orders.filter((o) => o.status === 'Pending');
  return (
    <Page title="Calls" sub="Pending orders to confirm by phone.">
      <Table head={['Order', 'Customer', 'Placed', 'Call', 'Done']} empty="No pending orders." rows={waiting.map((o) => ({ key: o.number, cells: [
        o.number, o.name, when(o.placedAt),
        <a className="link" href={`tel:${o.phone}`}>{o.phone}</a>,
        <label><input type="checkbox" className="cb" checked={done.includes(o.number)} onChange={() => toggle(o.number)} /> Called</label>,
      ] }))} />
    </Page>
  );
}
