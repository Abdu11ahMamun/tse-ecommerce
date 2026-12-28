import { Link, useParams } from 'react-router';
import { chip, orderTotal, statuses, useOrders, when, type Status } from '../../lib/adminData';
import { money } from '../../lib/products';

export default function OrderDetail() {
  const params = useParams();
  const { orders, setStatus } = useOrders();
  const order = orders.find((o) => o.number === Object.values(params)[0]);
  if (!order) return <p>Order not found. <Link className="link" to="/admin/orders">Back to orders</Link></p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Link className="link" to="/admin/orders">← Orders</Link>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <h1 className="h1">{order.number}</h1>
        <span className={`chip ${chip[order.status]}`}>{order.status}</span>
        <span className="muted">{when(order.placedAt)}</span>
        <Link className="btn btn-ghost" style={{ marginLeft: 'auto' }} to={`/admin/orders/${order.number}/edit`}>Edit</Link>
        <Link className="btn btn-ghost" to={`/admin/print/preview?type=invoice&orders=${order.number}`}>Print invoice</Link>
        <select className="input" aria-label="Change status" style={{ width: 'auto' }} value={order.status} onChange={(e) => setStatus(order.number, e.target.value as Status)}>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16, alignItems: 'start' }}>
        <section className="card">
          <div className="card-h">Items</div>
          <div style={{ padding: '8px 20px 16px' }}>
            {order.lines.map((l) => (
              <p key={`${l.name}-${l.option}`} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '6px 0' }}>
                <span>{l.quantity} × {l.name}{l.option && ` (${l.option})`}</span><span>{money(l.price * l.quantity)}</span>
              </p>
            ))}
            <p style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}><span>Delivery</span><span>{money(order.delivery)}</span></p>
            {!!order.discount && <p style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}><span>Discount</span><span>−{money(order.discount)}</span></p>}
            <p style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>Total ({order.paid ? 'paid online, demo' : 'cash on delivery'})</span><span>{money(orderTotal(order))}</span></p>
          </div>
        </section>
        <section className="card">
          <div className="card-h">Customer</div>
          <div style={{ padding: '12px 20px 16px' }}>
            <p className="v">{order.name}</p>
            <p><a className="link" href={`tel:${order.phone}`}>{order.phone}</a></p>
            <p>{order.address}</p>
            {order.note && <p className="muted">Note: {order.note}</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
