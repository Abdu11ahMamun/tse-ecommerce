import { useState } from 'react';
import { Link } from 'react-router';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { orderTotal, useOrders, when } from '../../lib/adminData';
import { money } from '../../lib/products';

export default function OrderInvoices() {
  const { orders } = useOrders();
  const [picked, setPicked] = useState<string[]>([]);
  const open = orders.filter((o) => o.status !== 'Cancelled');
  const link = (type: string) => `/admin/print/preview?type=${type}&orders=${picked.join(',')}`;
  return (
    <Page title="Invoices & labels" sub="Choose orders, then print." actions={
      <>
        <button type="button" className="btn btn-ghost" onClick={() => setPicked(picked.length === open.length ? [] : open.map((o) => o.number))}>Select all</button>
        {picked.length > 0 && <Link className="btn btn-primary" to={link('invoice')}>Invoices ({picked.length})</Link>}
        {picked.length > 0 && <Link className="btn btn-outline" to={link('label')}>Labels</Link>}
      </>
    }>
      <Table head={['', 'Order', 'Customer', 'Placed', 'Total']} rows={open.map((o) => ({ key: o.number, cells: [
        <input type="checkbox" className="cb" aria-label={`Select ${o.number}`} checked={picked.includes(o.number)} onChange={() => setPicked(picked.includes(o.number) ? picked.filter((n) => n !== o.number) : [...picked, o.number])} />,
        o.number, o.name, when(o.placedAt), money(orderTotal(o)),
      ] }))} />
    </Page>
  );
}
