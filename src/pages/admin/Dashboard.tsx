import { Link } from 'react-router';
import { chip, LOW_STOCK, orderTotal, statuses, stockOf, useOrders, when } from '../../lib/adminData';
import { money, products } from '../../lib/products';

export default function Dashboard() {
  const { orders } = useOrders();
  const sold = orders.filter((o) => o.status !== 'Cancelled');
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    const total = sold.filter((o) => new Date(o.placedAt).toDateString() === d.toDateString()).reduce((n, o) => n + orderTotal(o), 0);
    return { label: d.toLocaleDateString('en-GB', { weekday: 'short' }), total };
  });
  const top = Math.max(1, ...days.map((d) => d.total));
  const low = products.filter((p) => stockOf(p.id) <= LOW_STOCK);
  const stats = [
    { label: 'Sales today', value: money(days[6].total), to: '/admin/orders' },
    { label: 'Sales last 7 days', value: money(days.reduce((n, d) => n + d.total, 0)), to: '/admin/orders' },
    { label: 'Pending orders', value: orders.filter((o) => o.status === 'Pending').length, to: '/admin/orders?status=Pending' },
    { label: 'Low or out of stock', value: low.length, to: '/admin/products?tab=low' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h1 className="h1">Dashboard</h1>
      <section aria-label="At a glance" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16 }}>
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="card" style={{ padding: 18 }}>
            <p className="muted">{s.label}</p>
            <p style={{ fontSize: 28, fontWeight: 700 }}>{s.value}</p>
          </Link>
        ))}
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16 }}>
        <section className="card">
          <div className="card-h">Sales, last 7 days</div>
          <div style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 8, height: 230 }}>
            {days.map((d, i) => (
              <div key={i} title={`${d.label}: ${money(d.total)}`} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: 6 }}>
                <span className="muted" style={{ fontSize: 11 }}>{d.total ? (d.total >= 1000 ? `${(d.total / 1000).toFixed(1)}k` : d.total) : '0'}</span>
                <span style={{ width: '100%', maxWidth: 34, height: `${(d.total / top) * 140}px`, background: 'var(--brand)', borderRadius: '4px 4px 0 0' }} />
                <span style={{ fontSize: 12 }}>{d.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="card-h">Orders by status</div>
          <div style={{ padding: '8px 20px 16px' }}>
            {statuses.map((s) => (
              <Link key={s} to={`/admin/orders?status=${s}`} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span className={`chip ${chip[s]}`}>{s}</span><b>{orders.filter((o) => o.status === s).length}</b>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="card-h">Recent orders</div>
        <div className="scroll-x">
          <table className="tbl" style={{ minWidth: 560 }}>
            <thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o.number}>
                  <td><Link className="link" to={`/admin/orders/${o.number}`}>{o.number}</Link></td>
                  <td>{o.name}</td><td>{when(o.placedAt)}</td><td>{money(orderTotal(o))}</td>
                  <td><span className={`chip ${chip[o.status]}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="card-h">Low stock</div>
        <ul style={{ padding: '8px 20px 16px' }}>
          {low.map((p) => (
            <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span>{p.name}</span><b>{stockOf(p.id) === 0 ? 'Out of stock' : `${stockOf(p.id)} left`}</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
