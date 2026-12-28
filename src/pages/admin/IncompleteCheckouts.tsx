import { useState } from 'react';
import { Link } from 'react-router';
import Page from '../../components/admin/Page';
import Table from '../../components/admin/Table';
import { when } from '../../lib/adminData';
import { money } from '../../lib/products';
import { loadList, saveList } from '../../lib/storage';
import type { Draft } from '../storefront/Checkout';

const seed = (): Draft[] => [{ phone: '01900000001', name: 'Sample shopper', items: '1 × Ajwa Dates 1kg', total: 1400, at: new Date(Date.now() - 86400000).toISOString() }];

export default function IncompleteCheckouts() {
  const [rows, setRows] = useState(() => loadList('tse-incomplete', seed));
  const remove = (phone: string) => {
    const next = rows.filter((r) => r.phone !== phone);
    setRows(next);
    saveList('tse-incomplete', next);
  };
  return (
    <Page title="Incomplete checkouts" sub="Shoppers who entered a number but did not order.">
      <Table head={['Customer', 'Items', 'Value', 'Last seen', 'Actions']} rows={rows.map((r) => ({ key: r.phone, cells: [
        <><div className="v">{r.name || 'No name'}</div><a className="link" href={`tel:${r.phone}`}>{r.phone}</a></>,
        r.items, money(r.total), when(r.at),
        <span style={{ display: 'flex', gap: 12 }}>
          <Link className="link" to={`/admin/orders/create?phone=${r.phone}&name=${encodeURIComponent(r.name)}`}>Create order</Link>
          <button type="button" className="bad" onClick={() => remove(r.phone)}>Dismiss</button>
        </span>,
      ] }))} />
    </Page>
  );
}
