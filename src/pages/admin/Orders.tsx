import { Link, useSearchParams } from 'react-router';
import { chip, orderTotal, statuses, useOrders, when, type Status } from '../../lib/adminData';
import { money } from '../../lib/products';

export default function Orders() {
  const { orders, setStatus } = useOrders();
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? '';
  const q = params.get('q') ?? '';
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const found = orders.filter((o) => (!status || o.status === status) && `${o.number} ${o.name} ${o.phone}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="h1">Orders</h1>
        <Link className="btn btn-primary" to="/admin/orders/create">New order</Link>
      </div>
      <div className="tabs" role="tablist" aria-label="Order status" style={{ margin: 0 }}>
        {['', ...statuses].map((s) => (
          <button key={s} type="button" role="tab" aria-selected={status === s} className={`tab ${status === s ? 'on' : ''}`} onClick={() => set('status', s)}>
            {s || 'All'} <span className="muted">({s ? orders.filter((o) => o.status === s).length : orders.length})</span>
          </button>
        ))}
      </div>
      <input className="input" type="search" aria-label="Filter orders" placeholder="Search by order no., name or phone" value={q} onChange={(e) => set('q', e.target.value)} style={{ maxWidth: 420 }} />
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="scroll-x">
          <table className="tbl" style={{ minWidth: 760 }}>
            <thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Items</th><th>Total</th><th>Status</th><th>Change status</th></tr></thead>
            <tbody>
              {found.map((o) => (
                <tr key={o.number}>
                  <td><Link className="link" to={`/admin/orders/${o.number}`}>{o.number}</Link></td>
                  <td><div className="v">{o.name}</div><div className="k">{o.phone}</div></td>
                  <td>{when(o.placedAt)}</td>
                  <td>{o.lines.reduce((n, l) => n + l.quantity, 0)}</td>
                  <td>{money(orderTotal(o))}</td>
                  <td><span className={`chip ${chip[o.status]}`}>{o.status}</span></td>
                  <td>
                    <select className="input" aria-label={`Status of ${o.number}`} value={o.status} onChange={(e) => setStatus(o.number, e.target.value as Status)}>
                      {statuses.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {found.length === 0 && <tr><td colSpan={7} className="muted">No orders found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
