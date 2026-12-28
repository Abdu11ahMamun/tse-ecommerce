import { useState } from 'react';
import { Link } from 'react-router';
import { customersFrom, useOrders, when } from '../../lib/adminData';
import { money } from '../../lib/products';

export default function Customers() {
  const { orders } = useOrders();
  const [q, setQ] = useState('');
  const found = customersFrom(orders).filter((c) => `${c.name} ${c.phone}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 className="h1">Customers</h1>
      <input className="input" type="search" aria-label="Filter customers" placeholder="Search by name or phone" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: 420 }} />
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="scroll-x">
          <table className="tbl" style={{ minWidth: 560 }}>
            <thead><tr><th>Customer</th><th>Orders</th><th>Total spent</th><th>Last order</th></tr></thead>
            <tbody>
              {found.map((c) => (
                <tr key={c.phone}>
                  <td><Link className="link" to={`/admin/customers/${c.phone}`}>{c.name}</Link><div className="k">{c.phone}</div></td>
                  <td>{c.orders.length}</td><td>{money(c.spent)}</td><td>{when(c.last)}</td>
                </tr>
              ))}
              {found.length === 0 && <tr><td colSpan={4} className="muted">No customers found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
